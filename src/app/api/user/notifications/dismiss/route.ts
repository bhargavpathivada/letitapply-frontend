import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Notification, Transaction } from "@/lib/models";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { transactionId, notificationId } = await request.json();
  await connectDB();

  if (transactionId) {
    await Transaction.findOneAndUpdate(
      { _id: transactionId, userId: session.user.id },
      { bannerDismissed: true }
    );
  }

  if (notificationId) {
    await Notification.findOneAndUpdate(
      { _id: notificationId, userId: session.user.id },
      { bannerDismissed: true, read: true }
    );
  }

  return NextResponse.json({ success: true });
}
