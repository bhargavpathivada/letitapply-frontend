"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, CheckCircle2, QrCode } from "lucide-react";
import { signIn, useSession } from "next-auth/react";
import Image from "next/image";
import { GlowButton } from "@/components/ui/GlowButton";
import { PLAN_PRICES, PLAN_LABELS, type PlanType } from "@/lib/plans";
import {
  formatPurchaseApiError,
  mapPurchaseApiFieldErrors,
  validatePurchaseDetails,
  type PurchaseFormErrors,
} from "@/lib/validation/purchase";
import { prepareImageForUpload } from "@/lib/image-utils";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { cn } from "@/lib/utils";

interface PurchaseModalProps {
  plan: PlanType | null;
  onClose: () => void;
}

const PLAN_LABELS_LOCAL = PLAN_LABELS;

export function PurchaseModal({ plan, onClose }: PurchaseModalProps) {
  const { data: session } = useSession();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<PurchaseFormErrors>({});
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    city: "",
    upiReference: "",
    notes: "",
  });
  const [screenshot, setScreenshot] = useState<{
    data: string;
    mime: string;
    preview: string;
  } | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    if (session?.user) {
      setForm((f) => ({
        ...f,
        fullName: session.user.name ?? "",
        phone: session.user.phone ?? "",
      }));
    }
  }, [session]);

  if (!plan) return null;

  const amount = PLAN_PRICES[plan];

  const handleFile = async (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/") && !/\.(jpe?g|png|webp|gif|heic|heif)$/i.test(file.name)) {
      setFieldErrors((prev) => ({
        ...prev,
        screenshot: "Please upload an image file (JPG, PNG, etc.)",
      }));
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setFieldErrors((prev) => ({
        ...prev,
        screenshot: "Image must be under 8MB",
      }));
      return;
    }

    setUploadingImage(true);
    setError("");
    try {
      const prepared = await prepareImageForUpload(file);
      setScreenshot(prepared);
      setFieldErrors((prev) => ({ ...prev, screenshot: undefined }));
    } catch {
      setFieldErrors((prev) => ({
        ...prev,
        screenshot: "Could not read image. Try JPG or PNG.",
      }));
    } finally {
      setUploadingImage(false);
    }
  };

  const goToPaymentStep = () => {
    const errors = validatePurchaseDetails(form);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setError("Please fix the highlighted fields");
      return;
    }
    setError("");
    setStep(2);
  };

  const submitPurchase = async () => {
    const errors = validatePurchaseDetails(form);
    if (!screenshot) {
      errors.screenshot = "Please upload your payment screenshot";
    }
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setError("Please fix the highlighted fields");
      return;
    }
    if (!screenshot) return;

    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan,
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          city: form.city.trim(),
          upiReference: form.upiReference.trim(),
          notes: form.notes.trim(),
          screenshotData: screenshot.data,
          screenshotMimeType: screenshot.mime,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFieldErrors((prev) => ({
          ...prev,
          ...mapPurchaseApiFieldErrors(data.fieldErrors),
        }));
        throw new Error(formatPurchaseApiError(data));
      }
      setSuccess(true);
      setStep(3);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="card-elevated max-h-[90vh] w-full max-w-lg overflow-y-auto p-6 sm:p-8"
        >
          <div className="mb-6 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-primary">{PLAN_LABELS_LOCAL[plan]}</p>
              <h2 className="text-2xl font-bold text-heading">₹{amount}/month</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-secondary hover:bg-surface hover:text-heading"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {!session?.user ? (
            <div className="text-center">
              <p className="mb-4 text-secondary">Sign in with Google to continue</p>
              <GlowButton
                onClick={() =>
                  signIn("google", { callbackUrl: `${window.location.origin}/` })
                }
                className="w-full"
              >
                Continue with Google
              </GlowButton>
            </div>
          ) : success ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">Payment submitted!</h3>
              <p className="mt-2 text-sm text-secondary">
                We&apos;ll verify your payment and activate your plan shortly.
                Check your transactions page for updates.
              </p>
              <GlowButton href="/transactions" className="mt-6 w-full" onClick={onClose}>
                View transactions
              </GlowButton>
            </div>
          ) : (
            <>
              <div className="mb-6 flex gap-2">
                {[1, 2].map((s) => (
                  <div
                    key={s}
                    className={cn(
                      "h-1 flex-1 rounded-full",
                      step >= s ? "bg-primary" : "bg-border"
                    )}
                  />
                ))}
              </div>

              {step === 1 && (
                <div className="space-y-4">
                  <p className="text-sm text-secondary">Enter your details for verification</p>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-secondary">
                      Full name <span className="text-error">*</span>
                    </label>
                    <input
                      value={form.fullName}
                      onChange={(e) => {
                        setForm({ ...form, fullName: e.target.value });
                        if (fieldErrors.fullName) {
                          setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                        }
                      }}
                      placeholder="Your full name"
                      className={cn(
                        "w-full rounded-xl border bg-surface px-4 py-2.5 text-sm text-heading outline-none focus:border-primary/50",
                        fieldErrors.fullName ? "border-error" : "border-border"
                      )}
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1 text-xs text-error">{fieldErrors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-secondary">
                      Phone number <span className="text-error">*</span>
                    </label>
                    <input
                      value={form.phone}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                        setForm({ ...form, phone: digits });
                        if (fieldErrors.phone) {
                          setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      inputMode="numeric"
                      pattern="\d{10}"
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      className={cn(
                        "w-full rounded-xl border bg-surface px-4 py-2.5 text-sm text-heading outline-none focus:border-primary/50",
                        fieldErrors.phone ? "border-error" : "border-border"
                      )}
                    />
                    {fieldErrors.phone ? (
                      <p className="mt-1 text-xs text-error">{fieldErrors.phone}</p>
                    ) : (
                      <p className="mt-1 text-xs text-secondary">
                        {form.phone.length}/10 digits
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-secondary">
                      City
                    </label>
                    <input
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="Optional"
                      className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-heading outline-none focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-secondary">
                      Email (from Google)
                    </label>
                    <input
                      value={session.user.email ?? ""}
                      disabled
                      className="w-full cursor-not-allowed rounded-xl border border-border bg-surface/50 px-4 py-2.5 text-sm text-secondary"
                    />
                  </div>
                  {error && <p className="text-sm text-error">{error}</p>}
                  <GlowButton className="w-full" onClick={goToPaymentStep}>
                    Continue to payment
                  </GlowButton>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <div className="rounded-xl border border-border bg-surface/50 p-4 text-center">
                    <QrCode className="mx-auto mb-2 h-8 w-8 text-primary" />
                    <p className="text-sm font-medium text-heading">
                      Scan & pay ₹{amount}
                    </p>
                    <p className="mt-1 text-xs text-secondary">
                      UPI: letitapply@upi · letitapply@gmail.com
                    </p>
                    <div className="mx-auto mt-4 flex h-48 w-48 items-center justify-center rounded-xl border border-dashed border-primary/30 bg-background">
                      <Image
                        src="/payment-qr.svg"
                        alt="Payment QR"
                        width={180}
                        height={180}
                        className="rounded-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-heading">
                      Upload payment screenshot <span className="text-error">*</span>
                    </label>
                    <label
                      className={cn(
                        "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed bg-surface/30 px-4 py-8 transition-colors hover:border-primary/40",
                        fieldErrors.screenshot ? "border-error" : "border-border"
                      )}
                    >
                      <Upload className="mb-2 h-8 w-8 text-secondary" />
                      <span className="text-sm text-secondary">
                        {uploadingImage ? "Processing image..." : "Click to upload screenshot"}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
                      />
                    </label>
                    {screenshot && (
                      <ImageLightbox
                        src={screenshot.preview}
                        alt="Screenshot preview"
                        thumbnailClassName="mt-3 max-h-40 w-full"
                        hint="Tap to preview full image before submitting"
                      />
                    )}
                    {fieldErrors.screenshot && (
                      <p className="mt-1 text-xs text-error">{fieldErrors.screenshot}</p>
                    )}
                  </div>

                  {error && <p className="text-sm text-error">{error}</p>}

                  <div className="flex gap-3">
                    <GlowButton
                      variant="secondary"
                      className="flex-1"
                      onClick={() => setStep(1)}
                    >
                      Back
                    </GlowButton>
                    <GlowButton
                      className="flex-1"
                      onClick={submitPurchase}
                      disabled={loading || uploadingImage}
                    >
                      {loading ? "Submitting..." : "Submit payment"}
                    </GlowButton>
                  </div>
                </div>
              )}
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
