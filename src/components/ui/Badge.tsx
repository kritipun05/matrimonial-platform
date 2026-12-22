import * as React from "react";
import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | "default"
    | "burgundy"
    | "gold"
    | "verified"
    | "success"
    | "info"
    | "warning"
    | "error"
    | "outline";
  size?: "sm" | "md";
}

const variantStyles: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-beige text-charcoal border border-border",
  burgundy: "bg-burgundy-soft text-burgundy border border-burgundy/15",
  gold: "bg-gold-soft text-gold-dark border border-gold/50",
  verified: "bg-gold-soft text-charcoal border border-gold/60",
  success: "bg-success-soft text-success border border-success/20",
  info: "bg-info-soft text-info border border-info/20",
  warning: "bg-warning-soft text-warning border border-warning/25",
  error: "bg-error-soft text-error border border-error/20",
  outline: "bg-transparent text-muted border border-border-strong",
};

export function Badge({
  className,
  variant = "default",
  size = "sm",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium whitespace-nowrap transition-colors",
        size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-[13px]",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function VerifiedBadge({
  label = "Verified",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <Badge
      variant="verified"
      className={cn("font-medium tracking-[0.01em]", className)}
      title="Identity and phone verified by Aurelia Trust Team"
    >
      <ShieldCheck className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.8} />
      {label}
    </Badge>
  );
}
