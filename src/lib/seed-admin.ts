import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { Admin } from "@/lib/models";

export async function ensureAdminSeeded() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;

  const normalizedEmail = email.toLowerCase().trim();
  await connectDB();
  const existing = await Admin.findOne({ email: normalizedEmail });
  if (existing) return;

  const passwordHash = await bcrypt.hash(password, 12);
  await Admin.create({
    email: normalizedEmail,
    passwordHash,
    name: "LetItApply Admin",
  });
}
