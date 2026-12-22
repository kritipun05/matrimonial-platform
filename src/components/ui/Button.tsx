"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "gold" | "ghost" | "dark";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
  fullWidth?: boolean;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-burgundy text-ivory hover:bg-burgundy-dark active:bg-burgundy-dark shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] border border-transparent",
  secondary:
    "bg-beige text-charcoal hover:bg-beige-deep border border-border",
  outline:
    "bg-transparent text-burgundy border border-burgundy/40 hover:border-burgundy hover:bg-burgundy-soft/60",
  gold:
    "bg-gold text-charcoal hover:bg-gold-light border border-gold-dark/20 shadow-[var(--shadow-gold)]",
  ghost:
    "bg-transparent text-charcoal hover:bg-beige/80 hover:text-burgundy border border-transparent",
  dark:
    "bg-charcoal text-ivory hover:bg-charcoal/90 border border-transparent shadow-[var(--shadow-soft)]",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 px-4 text-sm rounded-lg gap-1.5",
  md: "h-11 px-5 text-sm rounded-xl gap-2",
  lg: "h-12 px-7 text-[15px] rounded-xl gap-2.5",
  icon: "h-10 w-10 rounded-xl p-0",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      fullWidth = false,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center font-medium tracking-[0.01em] whitespace-nowrap transition-all duration-200 ease-out cursor-pointer select-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-dark",
          "disabled:opacity-55 disabled:pointer-events-none",
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {isLoading && (
          <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
