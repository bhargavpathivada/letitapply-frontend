import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/lib/models";

async function syncUserToDb(
  googleId: string,
  email: string,
  name: string,
  image: string
) {
  await connectDB();
  return User.findOneAndUpdate(
    { googleId },
    { googleId, email: email.toLowerCase(), name, image },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
}

export const authConfig: NextAuthConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  pages: {
    signIn: "/",
    error: "/auth/error",
  },
  debug: process.env.NODE_ENV === "development",
  callbacks: {
    async signIn({ user, account }) {
      if (!user.email || account?.provider !== "google") return false;

      try {
        await syncUserToDb(
          account.providerAccountId,
          user.email,
          user.name ?? "User",
          user.image ?? ""
        );
      } catch (error) {
        console.error("[auth] signIn DB sync failed:", error);
        // Still allow sign-in — jwt callback will retry sync
      }
      return true;
    },
    async jwt({ token, account, user }) {
      if (account?.providerAccountId) {
        token.googleId = account.providerAccountId;
      }

      if (token.googleId) {
        try {
          await connectDB();
          let dbUser = await User.findOne({ googleId: token.googleId as string });

          if (!dbUser && user?.email) {
            dbUser = await syncUserToDb(
              token.googleId as string,
              user.email,
              user.name ?? "User",
              user.image ?? ""
            );
          }

          if (dbUser) {
            token.userId = dbUser._id.toString();
            token.plan = dbUser.plan;
            token.planStatus = dbUser.planStatus;
            token.isPremium = dbUser.isPremium;
            token.phone = dbUser.phone;
          }
        } catch (error) {
          console.error("[auth] jwt DB sync failed:", error);
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.userId as string) ?? "";
        session.user.plan = (token.plan as string) ?? "none";
        session.user.planStatus = (token.planStatus as string) ?? "none";
        session.user.isPremium = Boolean(token.isPremium);
        session.user.phone = (token.phone as string) ?? "";
      }
      return session;
    },
  },
  session: { strategy: "jwt" },
  trustHost: true,
};
