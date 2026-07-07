import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      plan: string;
      planStatus: string;
      isPremium: boolean;
      phone: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId?: string;
    googleId?: string;
    plan?: string;
    planStatus?: string;
    isPremium?: boolean;
    phone?: string;
  }
}
