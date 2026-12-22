"use client";

import { CheckCircle2, Sparkles } from "lucide-react";
import type { Gender } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RoleSelector({
  value,
  onChange,
}: {
  value: Gender;
  onChange: (role: Gender) => void;
}) {
  const options: { id: Gender; title: string; subtitle: string }[] = [
    {
      id: "bride",
      title: "Register as Bride",
      subtitle: "Seeking a compatible groom",
    },
    {
      id: "groom",
      title: "Register as Groom",
      subtitle: "Seeking a compatible bride",
    },
  ];

  return (
    <div className="space-y-1.5">
      <span className="block text-[13px] font-medium text-charcoal">
        I am creating this profile as
      </span>
      <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Register as Bride or Groom">
        {options.map((opt) => {
          const active = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(opt.id)}
              className={cn(
                "relative flex flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-200 cursor-pointer",
                active
                  ? "border-burgundy bg-burgundy-soft/70 shadow-[var(--shadow-soft)] ring-1 ring-burgundy/15"
                  : "border-border bg-surface hover:border-gold/70 hover:bg-beige/40"
              )}
            >
              <div className="flex w-full items-center justify-between gap-2 mb-1">
                <Sparkles
                  className={cn(
                    "h-4 w-4",
                    active ? "text-burgundy" : "text-gold-dark"
                  )}
                  strokeWidth={1.6}
                />
                {active && (
                  <CheckCircle2
                    className="h-4 w-4 text-burgundy"
                    strokeWidth={2}
                  />
                )}
              </div>
              <span
                className={cn(
                  "text-sm font-semibold",
                  active ? "text-burgundy" : "text-charcoal"
                )}
              >
                {opt.title}
              </span>
              <span className="text-[11.5px] text-muted mt-0.5 leading-snug">
                {opt.subtitle}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
