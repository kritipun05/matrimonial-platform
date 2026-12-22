import * as React from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center rounded-2xl bg-beige/45 border border-dashed border-border-strong px-6 py-14",
        className
      )}
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold-soft border border-gold/50 text-burgundy">
        {icon ?? <Sparkles className="h-6 w-6" strokeWidth={1.5} />}
      </div>
      <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
        {title}
      </h3>
      <p className="max-w-md text-sm text-muted leading-relaxed mb-6">
        {description}
      </p>
      {action && <div className="flex flex-wrap justify-center gap-3">{action}</div>}
    </div>
  );
}
