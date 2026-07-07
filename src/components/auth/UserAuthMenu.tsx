"use client";

import { useEffect, useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { Crown, LogOut } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { cn } from "@/lib/utils";

export function UserAuthMenu() {
  const { data: session, status } = useSession();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted || status === "loading") {
    return <div className="h-9 w-24 animate-pulse rounded-xl bg-surface" />;
  }

  if (!session?.user) {
    return (
      <GlowButton
        size="sm"
        onClick={() =>
          signIn("google", { callbackUrl: `${window.location.origin}/` })
        }
      >
        Sign in
      </GlowButton>
    );
  }

  const isPremium = session.user.isPremium;

  return (
    <div className="flex items-center gap-2">
      {isPremium && (
        <span className="hidden items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-400 sm:flex">
          <Crown className="h-3.5 w-3.5" />
          Premium
        </span>
      )}
      <Link
        href="/profile"
        className={cn(
          "flex items-center gap-2 rounded-xl border border-border bg-surface/80 px-3 py-1.5 text-sm transition-colors hover:border-white/15",
          isPremium && "ring-1 ring-amber-500/20"
        )}
      >
        <UserAvatar
          name={session.user.name}
          image={session.user.image}
          className="h-6 w-6 text-xs"
        />
        <span className="hidden max-w-[100px] truncate font-medium text-heading sm:inline">
          {session.user.name?.split(" ")[0]}
        </span>
      </Link>
      <button
        type="button"
        onClick={() => signOut()}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-secondary hover:text-heading"
        aria-label="Sign out"
      >
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  );
}
