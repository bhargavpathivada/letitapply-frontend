import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import {
  Notification,
  PLAN_PRICES,
  Transaction,
  User,
  type PlanType,
} from "@/lib/models";
import { purchaseSchema } from "@/lib/validation/purchase";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Sign in with Google first" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = purchaseSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const firstError =
        Object.values(fieldErrors).flat()[0] ??
        "Invalid form data. Please check all fields.";

      console.error("[purchase] validation failed:", fieldErrors);

      return NextResponse.json(
        { error: firstError, fieldErrors },
        { status: 400 }
      );
    }

    const { plan, fullName, phone, city, upiReference, notes, screenshotData, screenshotMimeType } =
      parsed.data;

    await connectDB();

    const existingPending = await Transaction.findOne({
      userId: session.user.id,
      status: "pending_verification",
    });

    if (existingPending) {
      return NextResponse.json(
        { error: "You already have a payment pending verification." },
        { status: 409 }
      );
    }

    const amount = PLAN_PRICES[plan as PlanType];
    const transaction = await Transaction.create({
      userId: session.user.id,
      plan,
      amount,
      customerDetails: { fullName, phone, city, upiReference, notes },
      screenshotData,
      screenshotMimeType,
      status: "pending_verification",
    });

    await User.findByIdAndUpdate(session.user.id, {
      phone,
      plan,
      planStatus: "pending",
      isPremium: false,
    });

    await Notification.create({
      userId: session.user.id,
      transactionId: transaction._id,
      type: "payment_pending",
      title: "Payment submitted",
      message: "Your payment is under review. We'll notify you once verified.",
    });

    return NextResponse.json({
      success: true,
      transactionId: transaction._id.toString(),
    });
  } catch (error) {
    console.error("Purchase error:", error);
    return NextResponse.json({ error: "Failed to submit purchase" }, { status: 500 });
  }
}
