"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function OtpInput({
  value,
  onChange,
  length = 6,
  error,
  disabled = false,
}: {
  value: string;
  onChange: (next: string) => void;
  length?: number;
  error?: string;
  disabled?: boolean;
}) {
  const inputsRef = React.useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, idx) => value[idx] ?? "");

  const focusIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(length - 1, idx));
    inputsRef.current[clamped]?.focus();
    inputsRef.current[clamped]?.select();
  };

  const handleChange = (idx: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[idx] = "";
      onChange(next.join(""));
      return;
    }

    const next = [...digits];
    cleaned.split("").forEach((ch, offset) => {
      if (idx + offset < length) next[idx + offset] = ch;
    });
    onChange(next.join(""));

    const nextFocus = Math.min(length - 1, idx + cleaned.length);
    focusIndex(nextFocus);
  };

  const handleKeyDown = (
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      const next = [...digits];
      next[idx - 1] = "";
      onChange(next.join(""));
      focusIndex(idx - 1);
      e.preventDefault();
    } else if (e.key === "ArrowLeft" && idx > 0) {
      focusIndex(idx - 1);
      e.preventDefault();
    } else if (e.key === "ArrowRight" && idx < length - 1) {
      focusIndex(idx + 1);
      e.preventDefault();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;
    onChange(pasted.padEnd(length, "").slice(0, length));
    focusIndex(Math.min(length - 1, pasted.length - 1));
  };

  return (
    <div className="space-y-2">
      <div
        className="flex items-center justify-between gap-2 sm:gap-3"
        role="group"
        aria-label="6-digit verification code"
      >
        {digits.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => {
              inputsRef.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={idx === 0 ? "one-time-code" : "off"}
            maxLength={1}
            disabled={disabled}
            value={digit}
            aria-label={`Digit ${idx + 1}`}
            onChange={(e) => handleChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onPaste={handlePaste}
            className={cn(
              "h-13 w-11 sm:h-14 sm:w-14 rounded-xl border bg-surface text-center font-serif text-2xl font-semibold text-burgundy tabular-nums transition-all duration-200",
              "focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/15",
              digit ? "border-gold bg-gold-soft/35" : "border-border-strong",
              error && "border-error focus:border-error focus:ring-error/15"
            )}
          />
        ))}
      </div>
      {error && (
        <p className="text-xs text-error text-center" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
