"use client";

import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-medium transition-colors",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/20",
        secondary:
          "bg-[var(--secondary)]/10 text-[var(--secondary)] border border-[var(--secondary)]/20",
        gold: "bg-[var(--accent-gold)]/10 text-[var(--accent-gold)] border border-[var(--accent-gold)]/20",
        success: "bg-green-100 text-green-700 border border-green-200",
        warning: "bg-amber-100 text-amber-700 border border-amber-200",
        muted:
          "bg-[var(--background-muted)] text-[var(--text-secondary)] border border-slate-200",
        gradient:
          "bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white border-0",
      },
      size: {
        sm: "text-xs px-2 py-0.5 rounded-md",
        md: "text-sm px-3 py-1 rounded-lg",
        lg: "text-base px-4 py-1.5 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  icon?: React.ReactNode;
}

export function Badge({
  className,
  variant,
  size,
  icon,
  children,
  ...props
}: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size, className }))} {...props}>
      {icon && icon}
      {children}
    </span>
  );
}

export { badgeVariants };
