"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, AlertCircle } from "lucide-react";

interface BannerData {
  transactionId: string;
  status: string;
  message: string;
  plan: string;
}

export function PaymentBanner() {
  const { status } = useSession();
  const [banner, setBanner] = useState<BannerData | null>(null);

  useEffect(() => {
    if (status !== "authenticated") return;
    fetch("/api/user/notifications")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.banner) setBanner(data.banner);
      })
      .catch(() => {});
  }, [status]);

  const dismiss = async () => {
    if (!banner) return;
    await fetch("/api/user/notifications/dismiss", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transactionId: banner.transactionId }),
    });
    setBanner(null);
  };

  if (!banner) return null;

  const isApproved = banner.status === "approved";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className={`fixed inset-x-0 top-16 z-[45] border-b px-4 py-3 ${
          isApproved
            ? "border-primary/30 bg-primary/15"
            : "border-error/30 bg-error/10"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {isApproved ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
            ) : (
              <AlertCircle className="h-5 w-5 shrink-0 text-error" />
            )}
            <p className="text-sm font-medium text-heading">{banner.message}</p>
          </div>
          <button
            type="button"
            onClick={dismiss}
            className="shrink-0 rounded-lg p-1 text-secondary hover:text-heading"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
