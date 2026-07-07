"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GlowButton } from "@/components/ui/GlowButton";
import { PLAN_LABELS, type PlanType } from "@/lib/plans";
import { toImageDataUrl } from "@/lib/image-utils";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

interface Transaction {
  _id: string;
  plan: PlanType;
  amount: number;
  status: string;
  customerDetails: {
    fullName: string;
    phone: string;
    city?: string;
    notes?: string;
  };
  rejectionReason?: string;
  screenshotMimeType?: string;
  screenshotData?: string;
  createdAt: string;
  reviewedAt?: string;
}

const STATUS_ICON = {
  pending_verification: Clock,
  approved: CheckCircle2,
  rejected: XCircle,
};

const STATUS_COLOR = {
  pending_verification: "text-amber-400",
  approved: "text-primary",
  rejected: "text-error",
};

export default function TransactionsPage() {
  const { status } = useSession();
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;
    fetch("/api/user/transactions")
      .then((r) => r.json())
      .then((d) => setTransactions(d.transactions ?? []))
      .finally(() => setLoading(false));
  }, [status]);

  if (status === "loading" || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <Container size="default">
          <h1 className="text-2xl font-bold">Your transactions</h1>
          <p className="mt-1 text-secondary">Payment history and verification status</p>

          {transactions.length === 0 ? (
            <div className="card mt-8 p-8 text-center">
              <p className="text-secondary">No transactions yet</p>
              <GlowButton href="/#pricing" className="mt-4">
                View plans
              </GlowButton>
            </div>
          ) : (
            <div className="mt-8 space-y-4">
              {transactions.map((tx) => {
                const Icon = STATUS_ICON[tx.status as keyof typeof STATUS_ICON] ?? Clock;
                const color = STATUS_COLOR[tx.status as keyof typeof STATUS_COLOR] ?? "text-secondary";
                const screenshotSrc = toImageDataUrl(tx.screenshotData, tx.screenshotMimeType);
                return (
                  <div key={tx._id} className="card-elevated p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <Icon className={`h-5 w-5 ${color}`} />
                          <h3 className="font-semibold">{PLAN_LABELS[tx.plan]}</h3>
                          <span className={`text-xs font-medium capitalize ${color}`}>
                            {tx.status.replace("_", " ")}
                          </span>
                        </div>
                        <p className="mt-1 text-2xl font-bold text-heading">₹{tx.amount}</p>
                        <p className="mt-2 text-xs text-secondary">
                          {new Date(tx.createdAt).toLocaleString("en-IN")}
                        </p>
                      </div>
                      {screenshotSrc && (
                        <ImageLightbox
                          src={screenshotSrc}
                          alt="Payment screenshot"
                          thumbnailClassName="h-24 w-auto max-w-[140px]"
                          hint="Tap to view full screenshot"
                        />
                      )}
                    </div>

                    <div className="divider my-4" />

                    <div className="grid gap-2 text-sm sm:grid-cols-2">
                      <p>
                        <span className="text-secondary">Name: </span>
                        {tx.customerDetails.fullName}
                      </p>
                      <p>
                        <span className="text-secondary">Phone: </span>
                        {tx.customerDetails.phone}
                      </p>
                      {tx.customerDetails.city && (
                        <p>
                          <span className="text-secondary">City: </span>
                          {tx.customerDetails.city}
                        </p>
                      )}
                    </div>

                    {tx.status === "rejected" && tx.rejectionReason && (
                      <div className="mt-4 rounded-xl border border-error/30 bg-error/10 p-3 text-sm text-error">
                        Rejection reason: {tx.rejectionReason}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}
