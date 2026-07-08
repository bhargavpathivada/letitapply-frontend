import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/mongodb";
import { Admin } from "@/lib/models";
import { COOKIE_NAME, createAdminToken } from "@/lib/admin-auth";
import { ensureAdminSeeded } from "@/lib/seed-admin";

export async function POST(request: Request) {
  try {
    await ensureAdminSeeded();
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    await connectDB();
    const admin = await Admin.findOne({ email: email.toLowerCase() });
    if (!admin) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = await createAdminToken(admin.email);
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return NextResponse.json({ success: true, email: admin.email });
  } catch (error) {
    console.error("Admin login error:", error);
    const message =
      error instanceof Error ? error.message : "Unknown error";
    if (
      message.includes("MONGODB_URI") ||
      message.includes("whitelist") ||
      message.includes("Could not connect")
    ) {
      return NextResponse.json(
        {
          error:
            "Database connection failed. Allow 0.0.0.0/0 in MongoDB Atlas Network Access.",
        },
        { status: 503 }
      );
    }
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
