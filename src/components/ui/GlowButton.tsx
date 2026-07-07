"use client";

import { cn } from "@/lib/utils";

interface GlowButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}

export function GlowButton({
  children,
  variant = "primary",
  size = "md",
  className,
  href,
  onClick,
  disabled,
  type = "button",
}: GlowButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary:
      "bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary-hover hover:shadow-primary/35 hover:-translate-y-0.5 active:translate-y-0",
    secondary:
      "border border-border bg-surface/80 text-heading backdrop-blur-sm hover:bg-card hover:border-white/14 hover:-translate-y-0.5 active:translate-y-0",
    ghost: "text-secondary hover:text-heading",
    danger:
      "border border-error/40 bg-error/15 text-error hover:bg-error/25 hover:border-error/60 hover:-translate-y-0.5 active:translate-y-0",
  };

  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-sm",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
