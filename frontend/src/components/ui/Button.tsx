import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

const VARIANT: Record<Variant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20",
  secondary:
    "bg-surface-dark text-slate-100 border border-surface-dark hover:bg-primary/10 hover:text-primary",
  ghost: "bg-transparent text-muted-text hover:text-slate-100 hover:bg-surface-dark",
};

const SIZE: Record<Size, string> = {
  sm: "px-3 py-2 text-sm rounded-xl",
  md: "px-5 py-3 text-sm rounded-xl",
  lg: "px-6 py-3.5 text-sm rounded-xl",
};

export default function Button({
  className,
  variant = "primary",
  size = "md",
  disabled,
  ...props
}: Props) {
  return (
    <button
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-bold transition-all",
        "focus:outline-none focus:ring-2 focus:ring-primary/30",
        disabled && "opacity-50 cursor-not-allowed",
        VARIANT[variant],
        SIZE[size],
        className
      )}
      {...props}
    />
  );
}