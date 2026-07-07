"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Crown,
  LogOut,
  RefreshCw,
  XCircle,
  Eye,
} from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";
import { PLAN_LABELS, type PlanType } from "@/lib/plans";
import { toImageDataUrl } from "@/lib/image-utils";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { cn } from "@/lib/utils";

type AdminTab = "pending" | "approved" | "rejected" | "premium";

interface DashboardData {
  pending: TransactionRow[];
  approved: TransactionRow[];
  rejected: TransactionRow[];
  premiumUsers: PremiumUser[];
  stats: { _id: string; count: number; approved: number; rejected: number }[];
  fetchedAt: string;
}

interface TransactionRow {
  _id: string;
  plan: PlanType;
  amount: number;
  status: string;
  customerDetails: {
    fullName: string;
    phone: string;
    city?: string;
    upiReference?: string;
    notes?: string;
  };
  screenshotData?: string;
  screenshotMimeType?: string;
  rejectionReason?: string;
  reviewedAt?: string;
  createdAt: string;
  userId: { name: string; email: string; image?: string; phone?: string };
}

interface PremiumUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  plan: string;
  planStatus: string;
}

const TABS: { id: AdminTab; label: string }[] = [
  { id: "pending", label: "Pending" },
  { id: "approved", label: "Approved" },
  { id: "rejected", label: "Rejected" },
  { id: "premium", label: "Premium users" },
];

function TransactionCard({
  tx,
  badge,
  badgeClass,
  onView,
}: {
  tx: TransactionRow;
  badge: string;
  badgeClass: string;
  onView: () => void;
}) {
  return (
    <div className="card flex flex-wrap items-center justify-between gap-4 p-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold">{tx.userId?.name ?? "Unknown user"}</p>
          <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", badgeClass)}>
            {badge}
          </span>
        </div>
        <p className="text-sm text-secondary">{tx.userId?.email}</p>
        <p className="mt-1 text-sm">
          {PLAN_LABELS[tx.plan]} · ₹{tx.amount} ·{" "}
          {new Date(tx.createdAt).toLocaleString("en-IN")}
        </p>
        {tx.rejectionReason && (
          <p className="mt-2 text-sm text-error">
            Reason: {tx.rejectionReason}
          </p>
        )}
      </div>
      <GlowButton size="sm" variant="secondary" onClick={onView}>
        <Eye className="mr-1.5 h-4 w-4" />
        View details
      </GlowButton>
    </div>
  );
}

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [data, setData] = useState<DashboardData | null>(null);
  const [tab, setTab] = useState<AdminTab>("pending");
  const [selected, setSelected] = useState<TransactionRow | null>(null);
  const [reviewReadOnly, setReviewReadOnly] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");

  const checkAuth = useCallback(async () => {
    const res = await fetch("/api/admin/me");
    setAuthed(res.ok);
  }, []);

  const fetchDashboard = useCallback(async () => {
    const res = await fetch("/api/admin/dashboard");
    if (res.ok) {
      const json = await res.json();
      setData(json);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (!authed) return;
    fetchDashboard();
    const interval = setInterval(fetchDashboard, 5000);
    return () => clearInterval(interval);
  }, [authed, fetchDashboard]);

  const openReview = (tx: TransactionRow, readOnly: boolean) => {
    setSelected(tx);
    setReviewReadOnly(readOnly);
    setRejectReason(tx.rejectionReason ?? "");
    setActionError("");
    setActionSuccess("");
  };

  const closeReview = () => {
    setSelected(null);
    setReviewReadOnly(false);
    setRejectReason("");
    setActionError("");
    setActionSuccess("");
  };

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (res.ok) {
      setAuthed(true);
      fetchDashboard();
    } else {
      const d = await res.json();
      setLoginError(d.error || "Login failed");
    }
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
    setData(null);
  };

  const approve = async (id: string) => {
    setActionLoading(true);
    setActionError("");
    setActionSuccess("");
    const res = await fetch(`/api/admin/transactions/${id}/approve`, { method: "POST" });
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      setActionError(d.error || "Failed to approve payment");
      setActionLoading(false);
      return;
    }
    setActionSuccess("Payment approved — user is now premium.");
    await fetchDashboard();
    setTimeout(closeReview, 800);
    setActionLoading(false);
  };

  const reject = async (id: string) => {
    const reason = rejectReason.trim();
    if (reason.length < 3) {
      setActionError("Enter a rejection reason (at least 3 characters)");
      return;
    }
    setActionLoading(true);
    setActionError("");
    setActionSuccess("");
    const res = await fetch(`/api/admin/transactions/${id}/reject`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reason }),
    });
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      setActionError(
        typeof d.error === "string" ? d.error : "Failed to reject payment"
      );
      setActionLoading(false);
      return;
    }
    setActionSuccess("Payment rejected — user has been notified.");
    await fetchDashboard();
    setTimeout(closeReview, 800);
    setActionLoading(false);
  };

  const tabCount = (t: AdminTab) => {
    if (!data) return 0;
    if (t === "pending") return data.pending.length;
    if (t === "approved") return data.approved.length;
    if (t === "rejected") return data.rejected.length;
    return data.premiumUsers.length;
  };

  if (authed === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <form onSubmit={login} className="card-elevated w-full max-w-md p-8">
          <h1 className="text-2xl font-bold">Admin Login</h1>
          <p className="mt-1 text-sm text-secondary">LetItApply admin panel</p>
          <div className="mt-6 space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary/50"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary/50"
            />
            {loginError && <p className="text-sm text-error">{loginError}</p>}
            <GlowButton type="submit" className="w-full">
              Sign in
            </GlowButton>
          </div>
        </form>
      </div>
    );
  }

  const selectedScreenshot = selected
    ? toImageDataUrl(selected.screenshotData, selected.screenshotMimeType)
    : null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-surface/80 px-4 py-4 backdrop-blur-xl sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Admin Panel</h1>
            <p className="text-xs text-secondary">
              Live · refreshes every 5s
              {data?.fetchedAt && ` · ${new Date(data.fetchedAt).toLocaleTimeString()}`}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={fetchDashboard}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-secondary hover:text-heading"
              aria-label="Refresh dashboard"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <GlowButton variant="secondary" size="sm" onClick={logout}>
              <LogOut className="mr-1.5 h-4 w-4" />
              Logout
            </GlowButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card p-5">
            <div className="flex items-center gap-2 text-amber-400">
              <Clock className="h-5 w-5" />
              <span className="text-sm font-medium">Pending</span>
            </div>
            <p className="mt-2 text-3xl font-bold">{data?.pending.length ?? 0}</p>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-2 text-primary">
              <CheckCircle2 className="h-5 w-5" />
              <span className="text-sm font-medium">Approved</span>
            </div>
            <p className="mt-2 text-3xl font-bold">{data?.approved.length ?? 0}</p>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-2 text-error">
              <XCircle className="h-5 w-5" />
              <span className="text-sm font-medium">Rejected</span>
            </div>
            <p className="mt-2 text-3xl font-bold">{data?.rejected.length ?? 0}</p>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-2 text-amber-400">
              <Crown className="h-5 w-5" />
              <span className="text-sm font-medium">Premium users</span>
            </div>
            <p className="mt-2 text-3xl font-bold">{data?.premiumUsers.length ?? 0}</p>
          </div>
        </div>

        {data?.stats?.length ? (
          <div className="mb-8 card p-4 text-sm text-secondary">
            <span className="font-medium text-heading">By plan: </span>
            {data.stats.map((s, i) => (
              <span key={s._id}>
                {i > 0 ? " · " : ""}
                {PLAN_LABELS[s._id as PlanType] ?? s._id}: {s.approved} approved,{" "}
                {s.rejected} rejected, {s.count} total
              </span>
            ))}
          </div>
        ) : null}

        <div className="mb-6 flex flex-wrap gap-2">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-medium transition-colors",
                tab === id
                  ? id === "rejected"
                    ? "bg-error text-white"
                    : "bg-primary text-white"
                  : "bg-surface text-secondary hover:text-heading"
              )}
            >
              {label}
              {tabCount(id) > 0 && (
                <span className="ml-1.5 rounded-full bg-white/20 px-1.5 text-xs">
                  {tabCount(id)}
                </span>
              )}
            </button>
          ))}
        </div>

        {tab === "pending" && (
          <div className="space-y-3">
            {!data?.pending.length ? (
              <p className="text-secondary">No pending payments</p>
            ) : (
              data.pending.map((tx) => (
                <TransactionCard
                  key={tx._id}
                  tx={tx}
                  badge="Pending review"
                  badgeClass="bg-amber-500/15 text-amber-400"
                  onView={() => openReview(tx, false)}
                />
              ))
            )}
          </div>
        )}

        {tab === "approved" && (
          <div className="space-y-3">
            {!data?.approved.length ? (
              <p className="text-secondary">No approved payments yet</p>
            ) : (
              data.approved.map((tx) => (
                <TransactionCard
                  key={tx._id}
                  tx={tx}
                  badge="Approved"
                  badgeClass="bg-primary/15 text-primary"
                  onView={() => openReview(tx, true)}
                />
              ))
            )}
          </div>
        )}

        {tab === "rejected" && (
          <div className="space-y-3">
            {!data?.rejected.length ? (
              <p className="text-secondary">No rejected payments</p>
            ) : (
              data.rejected.map((tx) => (
                <TransactionCard
                  key={tx._id}
                  tx={tx}
                  badge="Rejected"
                  badgeClass="bg-error/15 text-error"
                  onView={() => openReview(tx, true)}
                />
              ))
            )}
          </div>
        )}

        {tab === "premium" && (
          <div className="grid gap-3 sm:grid-cols-2">
            {!data?.premiumUsers.length ? (
              <p className="text-secondary">No premium users yet</p>
            ) : (
              data.premiumUsers.map((u) => (
                <div key={u._id} className="card flex items-center gap-3 p-4">
                  <Crown className="h-5 w-5 text-amber-400" />
                  <div>
                    <p className="font-semibold">{u.name}</p>
                    <p className="text-sm text-secondary">{u.email}</p>
                    <p className="text-xs capitalize text-primary">
                      {u.plan?.replace("_", " ")} · {u.phone || "No phone"}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="card-elevated max-h-[90vh] w-full max-w-lg overflow-y-auto p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">
                  {reviewReadOnly ? "Payment details" : "Review payment"}
                </h2>
                <p className="text-sm text-secondary">{selected.userId?.email}</p>
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize",
                  selected.status === "pending_verification" && "bg-amber-500/15 text-amber-400",
                  selected.status === "approved" && "bg-primary/15 text-primary",
                  selected.status === "rejected" && "bg-error/15 text-error"
                )}
              >
                {selected.status.replace("_", " ")}
              </span>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <p>
                <span className="text-secondary">Plan:</span> {PLAN_LABELS[selected.plan]}
              </p>
              <p>
                <span className="text-secondary">Amount:</span> ₹{selected.amount}
              </p>
              <p>
                <span className="text-secondary">Name:</span>{" "}
                {selected.customerDetails.fullName}
              </p>
              <p>
                <span className="text-secondary">Phone:</span>{" "}
                {selected.customerDetails.phone}
              </p>
              {selected.customerDetails.city && (
                <p>
                  <span className="text-secondary">City:</span>{" "}
                  {selected.customerDetails.city}
                </p>
              )}
              {selected.reviewedAt && (
                <p>
                  <span className="text-secondary">Reviewed:</span>{" "}
                  {new Date(selected.reviewedAt).toLocaleString("en-IN")}
                </p>
              )}
            </div>

            {selected.rejectionReason && (
              <div className="mt-4 rounded-xl border border-error/30 bg-error/10 p-3 text-sm text-error">
                <span className="font-medium">Rejection reason: </span>
                {selected.rejectionReason}
              </div>
            )}

            {selectedScreenshot && (
              <div className="mt-4">
                <ImageLightbox
                  src={selectedScreenshot}
                  alt="Payment screenshot"
                  thumbnailClassName="max-h-60 w-full"
                />
              </div>
            )}

            {!reviewReadOnly && (
              <>
                <label className="mt-4 block text-xs font-medium text-secondary">
                  Rejection reason <span className="text-error">*</span> (required to reject)
                </label>
                <textarea
                  placeholder="e.g. Screenshot unclear, amount mismatch, wrong UPI ID..."
                  value={rejectReason}
                  onChange={(e) => {
                    setRejectReason(e.target.value);
                    setActionError("");
                  }}
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-heading outline-none focus:border-error/50"
                  rows={3}
                />
              </>
            )}

            {actionError && <p className="mt-3 text-sm text-error">{actionError}</p>}
            {actionSuccess && (
              <p className="mt-3 text-sm text-primary">{actionSuccess}</p>
            )}

            {!reviewReadOnly ? (
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <GlowButton
                  className="flex-1"
                  onClick={() => approve(selected._id)}
                  disabled={actionLoading}
                >
                  {actionLoading ? "Processing..." : "Approve"}
                </GlowButton>
                <GlowButton
                  variant="danger"
                  className="flex-1"
                  onClick={() => reject(selected._id)}
                  disabled={actionLoading}
                >
                  {actionLoading ? "Processing..." : "Reject"}
                </GlowButton>
              </div>
            ) : null}

            <button
              type="button"
              onClick={closeReview}
              className="mt-3 w-full text-sm text-secondary hover:text-heading"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
