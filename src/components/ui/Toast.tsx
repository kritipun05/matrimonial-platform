"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from "lucide-react";
import type { ToastMessage } from "@/lib/types";
import { cn } from "@/lib/utils";

const variantConfig = {
  success: {
    icon: CheckCircle2,
    classes: "border-success/25 bg-surface text-charcoal",
    iconClass: "text-success",
  },
  info: {
    icon: Info,
    classes: "border-gold/60 bg-surface text-charcoal",
    iconClass: "text-gold-dark",
  },
  warning: {
    icon: AlertTriangle,
    classes: "border-warning/30 bg-surface text-charcoal",
    iconClass: "text-warning",
  },
  error: {
    icon: XCircle,
    classes: "border-error/30 bg-surface text-charcoal",
    iconClass: "text-error",
  },
};

export function ToastViewport({
  toasts,
  onDismiss,
}: {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}) {
  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 w-[calc(100vw-2.5rem)] max-w-sm pointer-events-none"
      aria-live="polite"
      aria-label="Notifications"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const cfg = variantConfig[toast.variant];
          const Icon = cfg.icon;
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "pointer-events-auto flex items-start gap-3 rounded-2xl border p-4 shadow-[var(--shadow-elevated)]",
                cfg.classes
              )}
              role="status"
            >
              <Icon
                className={cn("h-5 w-5 shrink-0 mt-0.5", cfg.iconClass)}
                strokeWidth={1.7}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-charcoal leading-snug">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="mt-1 text-xs text-muted leading-relaxed">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                className="rounded-lg p-1 text-subtle hover:text-charcoal hover:bg-beige transition-colors cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
