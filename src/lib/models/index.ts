import mongoose, { Schema, type Model, type InferSchemaType } from "mongoose";
import { PLANS, PLAN_PRICES, type PlanType } from "@/lib/plans";

export { PLANS, PLAN_PRICES, type PlanType };

export const TRANSACTION_STATUSES = [
  "pending_verification",
  "approved",
  "rejected",
] as const;
export type TransactionStatus = (typeof TRANSACTION_STATUSES)[number];

const UserSchema = new Schema(
  {
    googleId: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    image: { type: String },
    phone: { type: String, default: "" },
    plan: {
      type: String,
      enum: ["none", ...PLANS],
      default: "none",
    },
    planStatus: {
      type: String,
      enum: ["none", "pending", "active", "rejected"],
      default: "none",
    },
    isPremium: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const TransactionSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    plan: { type: String, enum: PLANS, required: true, index: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    status: {
      type: String,
      enum: TRANSACTION_STATUSES,
      default: "pending_verification",
      index: true,
    },
    customerDetails: {
      fullName: { type: String, required: true },
      phone: { type: String, required: true },
      city: { type: String, default: "" },
      upiReference: { type: String, default: "" },
      notes: { type: String, default: "" },
    },
    screenshotMimeType: { type: String, default: "" },
    screenshotData: { type: String, default: "" },
    rejectionReason: { type: String, default: "" },
    reviewedBy: { type: String, default: "" },
    reviewedAt: { type: Date },
    bannerDismissed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const NotificationSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    transactionId: {
      type: Schema.Types.ObjectId,
      ref: "Transaction",
    },
    type: {
      type: String,
      enum: ["payment_approved", "payment_rejected", "payment_pending"],
      required: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
    bannerDismissed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const AdminSchema = new Schema(
  {
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    name: { type: String, default: "Admin" },
  },
  { timestamps: true }
);

export type IUser = InferSchemaType<typeof UserSchema> & {
  _id: mongoose.Types.ObjectId;
};
export type ITransaction = InferSchemaType<typeof TransactionSchema> & {
  _id: mongoose.Types.ObjectId;
};
export type INotification = InferSchemaType<typeof NotificationSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const User =
  (mongoose.models.User as Model<IUser>) ||
  mongoose.model<IUser>("User", UserSchema);

export const Transaction =
  (mongoose.models.Transaction as Model<ITransaction>) ||
  mongoose.model<ITransaction>("Transaction", TransactionSchema);

export const Notification =
  (mongoose.models.Notification as Model<INotification>) ||
  mongoose.model<INotification>("Notification", NotificationSchema);

export const Admin =
  (mongoose.models.Admin as Model<InferSchemaType<typeof AdminSchema>>) ||
  mongoose.model("Admin", AdminSchema);
