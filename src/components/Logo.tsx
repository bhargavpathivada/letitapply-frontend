import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn("group flex items-center gap-2.5", className)}>
      <span className="relative flex h-8 w-8 items-center justify-center">
        <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary to-accent opacity-90 transition-opacity group-hover:opacity-100" />
        <span className="relative text-sm font-black text-white">L</span>
      </span>
      <span className="text-[17px] font-bold tracking-tight">
        <span className="text-heading">LetIt</span>
        <span className="text-primary">Apply</span>
      </span>
    </span>
  );
}
