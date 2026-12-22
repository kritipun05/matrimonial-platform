import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "surface" | "beige" | "outlined" | "luxury";
  hoverable?: boolean;
}

const variantStyles: Record<NonNullable<CardProps["variant"]>, string> = {
  surface: "bg-surface border border-border shadow-[var(--shadow-soft)]",
  beige: "bg-beige/70 border border-border",
  outlined: "bg-ivory border border-border-strong",
  luxury:
    "bg-surface border border-gold/45 shadow-[var(--shadow-card)] ring-1 ring-gold/15",
};

export function Card({
  className,
  variant = "surface",
  hoverable = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl transition-all duration-300 ease-out",
        variantStyles[variant],
        hoverable &&
          "hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)] hover:border-gold/60",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("px-6 pt-6 pb-3 flex flex-col gap-1.5", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-6 py-4", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("px-6 pt-3 pb-6 flex items-center gap-3", className)}
      {...props}
    />
  );
}
