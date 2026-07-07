import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Notification, Transaction } from "@/lib/models";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const [notifications, pendingBanner] = await Promise.all([
    Notification.find({ userId: session.user.id })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean(),
    Transaction.findOne({
      userId: session.user.id,
      status: { $in: ["approved", "rejected"] },
      bannerDismissed: false,
    })
      .sort({ updatedAt: -1 })
      .lean(),
  ]);

  let banner = null;
  if (pendingBanner) {
    banner = {
      transactionId: pendingBanner._id.toString(),
      status: pendingBanner.status,
      message:
        pendingBanner.status === "approved"
          ? `Your ${pendingBanner.plan === "diy" ? "DIY" : "Done For You"} plan is now active!`
          : `Payment rejected: ${pendingBanner.rejectionReason || "Please contact support."}`,
      plan: pendingBanner.plan,
    };
  }

  return NextResponse.json({ notifications, banner });
}
