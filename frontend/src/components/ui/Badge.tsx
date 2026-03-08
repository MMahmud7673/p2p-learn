import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

type Variant = "primary" | "neutral" | "success" | "warning";

type Props = HTMLAttributes<HTMLSpanElement> & {
  variant?: Variant;
};

const VARIANT: Record<Variant, string> = {
  primary: "bg-primary/20 text-primary",
  neutral: "bg-surface-dark text-muted-text",
  success: "bg-emerald-500/10 text-emerald-400",
  warning: "bg-amber-500/10 text-amber-400",
};

export default function Badge({ className, variant = "neutral", ...props }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-lg",
        "text-[10px] font-bold uppercase tracking-wider",
        VARIANT[variant],
        className
      )}
      {...props}
    />
  );
}