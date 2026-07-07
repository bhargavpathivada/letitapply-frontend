import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {label && (
        <div
          className={cn(
            "label-line mb-5",
            align === "center" && "max-w-xs mx-auto"
          )}
        >
          <span className="shrink-0 text-xs font-semibold tracking-widest text-primary uppercase">
            {label}
          </span>
        </div>
      )}
      <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl sm:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-secondary sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
