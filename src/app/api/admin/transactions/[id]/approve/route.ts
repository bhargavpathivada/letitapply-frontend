import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Notification, Transaction, User } from "@/lib/models";
import { getAdminSession } from "@/lib/admin-auth";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  await connectDB();

  const transaction = await Transaction.findById(id);
  if (!transaction || transaction.status !== "pending_verification") {
    return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
  }

  transaction.status = "approved";
  transaction.reviewedBy = admin.email;
  transaction.reviewedAt = new Date();
  transaction.bannerDismissed = false;
  await transaction.save();

  await User.findByIdAndUpdate(transaction.userId, {
    plan: transaction.plan,
    planStatus: "active",
    isPremium: true,
    phone: transaction.customerDetails?.phone || undefined,
  });

  await Notification.create({
    userId: transaction.userId,
    transactionId: transaction._id,
    type: "payment_approved",
    title: "Payment approved!",
    message: `Your ${transaction.plan === "diy" ? "DIY" : "Done For You"} plan is now active. Welcome aboard!`,
  });

  return NextResponse.json({ success: true });
}
