import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Transaction, User } from "@/lib/models";
import { getAdminSession } from "@/lib/admin-auth";
import { ensureAdminSeeded } from "@/lib/seed-admin";

export async function GET() {
  await ensureAdminSeeded();
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const [pending, approved, rejected, premiumUsers, stats] = await Promise.all([
    Transaction.find({ status: "pending_verification" })
      .populate("userId", "name email image phone")
      .sort({ createdAt: -1 })
      .lean(),
    Transaction.find({ status: "approved" })
      .populate("userId", "name email image phone plan isPremium")
      .sort({ reviewedAt: -1 })
      .limit(50)
      .lean(),
    Transaction.find({ status: "rejected" })
      .populate("userId", "name email image")
      .sort({ reviewedAt: -1 })
      .limit(30)
      .lean(),
    User.find({ isPremium: true })
      .select("name email phone plan planStatus createdAt")
      .sort({ updatedAt: -1 })
      .lean(),
    Transaction.aggregate([
      {
        $group: {
          _id: "$plan",
          count: { $sum: 1 },
          approved: {
            $sum: { $cond: [{ $eq: ["$status", "approved"] }, 1, 0] },
          },
          rejected: {
            $sum: { $cond: [{ $eq: ["$status", "rejected"] }, 1, 0] },
          },
        },
      },
    ]),
  ]);

  return NextResponse.json({
    pending,
    approved,
    rejected,
    premiumUsers,
    stats,
    fetchedAt: new Date().toISOString(),
  });
}
