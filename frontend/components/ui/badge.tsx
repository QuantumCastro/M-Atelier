import { cn } from "@/lib/utils/cn";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "accent" | "muted" | "warning";
  className?: string;
};

export function Badge({ children, tone = "accent", className }: BadgeProps) {
  const tones: Record<Required<BadgeProps>["tone"], string> = {
    accent: "bg-brand/10 text-brand border-brand/30",
    muted: "bg-surface text-foreground border-border",
    warning: "bg-amber-100 text-amber-900 border-amber-200 dark:bg-amber-900/30 dark:text-amber-100",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium", tones[tone], className)}>
      {children}
    </span>
  );
}

