"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white shadow-lg hover:shadow-xl focus:ring-[var(--primary)]",
        secondary:
          "bg-[var(--secondary)] hover:bg-[var(--secondary-dark)] text-white shadow-md hover:shadow-lg focus:ring-[var(--secondary)]",
        outline:
          "border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white focus:ring-[var(--primary)]",
        ghost:
          "text-[var(--text-secondary)] hover:text-[var(--primary)] hover:bg-[var(--background-muted)] focus:ring-[var(--primary)]",
        gold: "bg-[var(--accent-gold)] hover:bg-amber-600 text-white shadow-lg hover:shadow-xl focus:ring-[var(--accent-gold)]",
      },
      size: {
        sm: "text-sm px-4 py-2 rounded-lg",
        md: "text-base px-6 py-3 rounded-xl",
        lg: "text-lg px-8 py-4 rounded-xl",
        xl: "text-xl px-10 py-5 rounded-2xl",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
      glow: {
        true: "animate-pulse-glow",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
      glow: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      glow,
      icon,
      iconPosition = "right",
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, fullWidth, glow, className }))}
        ref={ref}
        {...props}
      >
        {icon && iconPosition === "left" && icon}
        {children}
        {icon && iconPosition === "right" && icon}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
