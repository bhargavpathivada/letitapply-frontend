import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/mongodb";
import { Notification, Transaction, User } from "@/lib/models";
import { getAdminSession } from "@/lib/admin-auth";

const rejectSchema = z.object({
  reason: z.string().min(3, "Rejection reason is required"),
});

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = rejectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Rejection reason must be at least 3 characters" },
      { status: 400 }
    );
  }

  const { id } = await params;
  await connectDB();

  const transaction = await Transaction.findById(id);
  if (!transaction || transaction.status !== "pending_verification") {
    return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
  }

  transaction.status = "rejected";
  transaction.rejectionReason = parsed.data.reason;
  transaction.reviewedBy = admin.email;
  transaction.reviewedAt = new Date();
  transaction.bannerDismissed = false;
  await transaction.save();

  await User.findByIdAndUpdate(transaction.userId, {
    planStatus: "rejected",
    isPremium: false,
  });

  await Notification.create({
    userId: transaction.userId,
    transactionId: transaction._id,
    type: "payment_rejected",
    title: "Payment rejected",
    message: parsed.data.reason,
  });

  return NextResponse.json({ success: true });
}
