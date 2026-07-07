"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { GlowButton } from "@/components/ui/GlowButton";

const ERROR_MESSAGES: Record<string, string> = {
  Configuration: "Server auth configuration is incorrect. Check .env.local and restart the dev server.",
  AccessDenied: "Access was denied. You may not have permission to sign in.",
  Verification: "The sign-in link expired or was already used.",
  OAuthSignin: "Could not start Google sign-in. Check Google OAuth credentials.",
  OAuthCallback: "Google callback failed. Ensure redirect URI and JavaScript origins match your port.",
  OAuthAccountNotLinked: "This email is linked to another account.",
  Default: "Something went wrong during sign-in.",
};

function AuthErrorContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error") ?? "Default";
  const message = ERROR_MESSAGES[error] ?? ERROR_MESSAGES.Default;

  return (
    <div className="card-elevated mx-auto max-w-md p-8 text-center">
      <h1 className="text-xl font-bold text-heading">Sign-in failed</h1>
      <p className="mt-3 text-sm text-secondary">{message}</p>
      {error && (
        <p className="mt-2 text-xs text-secondary">Error code: {error}</p>
      )}
      <div className="mt-6 space-y-3">
        <GlowButton href="/" className="w-full">
          Back to home
        </GlowButton>
        <p className="text-xs text-secondary">
          Using port 3001? Add{" "}
          <code className="text-primary">http://localhost:3001</code> to Google
          Console → Authorized JavaScript origins.
        </p>
      </div>
    </div>
  );
}

export default function AuthErrorPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Suspense fallback={<div className="text-secondary">Loading...</div>}>
        <AuthErrorContent />
      </Suspense>
    </div>
  );
}
