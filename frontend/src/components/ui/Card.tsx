import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "soft";
};

export default function Card({ className, variant = "default", ...props }: Props) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-surface-dark bg-card-dark",
        variant === "soft" && "bg-card-dark/80",
        className
      )}
      {...props}
    />
  );
}