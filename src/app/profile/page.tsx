"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Crown, Save } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GlowButton } from "@/components/ui/GlowButton";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ProfilePage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [nameError, setNameError] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
  }, [status, router]);

  useEffect(() => {
    if (session?.user) {
      setName(session.user.name ?? "");
      setPhone(session.user.phone ?? "");
    }
  }, [session]);

  const save = async () => {
    setSaving(true);
    setMessage("");
    setPhoneError("");
    setNameError("");

    if (!name.trim() || name.trim().length < 2) {
      setNameError("Name must be at least 2 characters");
      setSaving(false);
      return;
    }
    if (phone && !/^\d{10}$/.test(phone)) {
      setPhoneError("Phone number must be exactly 10 digits");
      setSaving(false);
      return;
    }

    const res = await fetch("/api/user/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), phone }),
    });
    const data = await res.json();
    if (res.ok) {
      await update();
      setMessage("Profile updated!");
    } else {
      setMessage(data.error || "Failed to save");
    }
    setSaving(false);
  };

  if (status === "loading" || !session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  const isPremium = session.user.isPremium;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <Container size="narrow">
          <div className="card-elevated p-6 sm:p-8">
            <div className="mb-8 flex items-center gap-4">
              <UserAvatar
                name={session.user.name}
                image={session.user.image}
                className={`h-16 w-16 text-xl ${isPremium ? "ring-2 ring-amber-500/50" : ""}`}
              />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold">{session.user.name}</h1>
                  {isPremium && (
                    <span className="flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-bold text-amber-400">
                      <Crown className="h-3.5 w-3.5" />
                      Premium
                    </span>
                  )}
                </div>
                <p className="text-sm text-secondary capitalize">
                  {session.user.plan !== "none"
                    ? `${session.user.plan.replace("_", " ")} · ${session.user.planStatus}`
                    : "No active plan"}
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-secondary">
                  Email (from Google — cannot edit)
                </label>
                <input
                  value={session.user.email ?? ""}
                  disabled
                  className="w-full cursor-not-allowed rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-secondary"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-secondary">
                  Full name
                </label>
                <input
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setNameError("");
                  }}
                  className={`w-full rounded-xl border bg-surface px-4 py-3 text-sm text-heading outline-none focus:border-primary/50 ${nameError ? "border-error" : "border-border"}`}
                />
                {nameError && <p className="mt-1 text-xs text-error">{nameError}</p>}
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-secondary">
                  Phone number
                </label>
                <input
                  value={phone}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                    setPhone(digits);
                    setPhoneError("");
                  }}
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  className={`w-full rounded-xl border bg-surface px-4 py-3 text-sm text-heading outline-none focus:border-primary/50 ${phoneError ? "border-error" : "border-border"}`}
                />
                {phoneError ? (
                  <p className="mt-1 text-xs text-error">{phoneError}</p>
                ) : (
                  <p className="mt-1 text-xs text-secondary">{phone.length}/10 digits</p>
                )}
              </div>
            </div>

            {message && (
              <p className="mt-4 text-sm text-primary">{message}</p>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <GlowButton onClick={save} disabled={saving}>
                <Save className="mr-2 h-4 w-4" />
                {saving ? "Saving..." : "Save changes"}
              </GlowButton>
              <GlowButton href="/transactions" variant="secondary">
                View transactions
              </GlowButton>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
