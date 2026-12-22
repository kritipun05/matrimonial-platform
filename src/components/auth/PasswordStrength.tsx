"use client";

import { cn } from "@/lib/utils";

export function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;

  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const labels = ["Very weak", "Weak", "Fair", "Good", "Strong"];
  const colors = [
    "bg-error",
    "bg-error",
    "bg-warning",
    "bg-gold-dark",
    "bg-success",
  ];

  return (
    <div className="space-y-1.5 pt-0.5" aria-live="polite">
      <div className="grid grid-cols-4 gap-1.5">
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            className={cn(
              "h-1 rounded-full transition-colors duration-300",
              idx < score ? colors[score] : "bg-border"
            )}
          />
        ))}
      </div>
      <p className="text-[11px] text-muted flex items-center justify-between">
        <span>Password strength</span>
        <span className="font-medium text-charcoal">{labels[score]}</span>
      </p>
    </div>
  );
}
