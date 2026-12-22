import Link from "next/link";
import { SITE_CONFIG } from "@/lib/config";
import { cn } from "@/lib/utils";

export function Logo({
  variant = "dark",
  showTagline = false,
  className,
}: {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 group focus-visible:outline-gold-dark rounded-lg",
        className
      )}
      aria-label={`${SITE_CONFIG.fullName} Home`}
    >
      {/* Interlocking botanical gold rings monogram */}
      <span
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-105",
          isLight
            ? "border-gold/70 bg-ivory/10"
            : "border-gold/70 bg-burgundy shadow-[var(--shadow-soft)]"
        )}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle
            cx="9.5"
            cy="12"
            r="5.25"
            stroke="#D6B477"
            strokeWidth="1.45"
          />
          <circle
            cx="14.5"
            cy="12"
            r="5.25"
            stroke="#EAD7B1"
            strokeWidth="1.45"
          />
          <path
            d="M12 5.4L13.1 7.1L12 8.8L10.9 7.1L12 5.4Z"
            fill="#D6B477"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[22px] font-semibold tracking-[0.04em]",
            isLight ? "text-ivory" : "text-burgundy"
          )}
        >
          {SITE_CONFIG.name}
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-1 text-[10px] uppercase tracking-[0.22em] font-medium",
              isLight ? "text-gold-light" : "text-gold-dark"
            )}
          >
            Matrimony
          </span>
        ) : (
          <span
            className={cn(
              "mt-0.5 text-[9px] uppercase tracking-[0.24em] font-medium",
              isLight ? "text-gold-light/90" : "text-gold-dark"
            )}
          >
            Matrimony
          </span>
        )}
      </span>
    </Link>
  );
}
