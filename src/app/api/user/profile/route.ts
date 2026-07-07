import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/lib/models";
import { profileUpdateSchema } from "@/lib/validation/profile";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const user = await User.findById(session.user.id).select(
    "name email phone image plan planStatus isPremium createdAt"
  );

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({ user });
}

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = profileUpdateSchema.safeParse(body);
  if (!parsed.success) {
    const error =
      parsed.error.issues[0]?.message ?? "Invalid profile data";
    return NextResponse.json({ error }, { status: 400 });
  }

  const { phone, name } = parsed.data;
  await connectDB();

  const user = await User.findByIdAndUpdate(
    session.user.id,
    { phone, name },
    { returnDocument: "after" }
  ).select("name email phone image plan planStatus isPremium");

  return NextResponse.json({ user });
}
