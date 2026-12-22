"use client";

import * as React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Sparkles, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/layout/Logo";

export function AuthSplitLayout({
  title,
  subtitle,
  children,
  footerPrompt,
  imageSrc = "/images/stories/couple-2.jpg",
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footerPrompt?: React.ReactNode;
  imageSrc?: string;
}) {
  const [imgError, setImgError] = React.useState(false);

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-ivory">
      {/* Left Editorial Imagery Panel (Desktop) */}
      <aside className="relative hidden lg:flex lg:col-span-5 xl:col-span-5 flex-col justify-between overflow-hidden bg-burgundy-dark p-10 xl:p-14 text-ivory">
        {!imgError ? (
          <img
            src={imageSrc}
            alt="Serene happy couple sharing tea"
            onError={() => setImgError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-burgundy-dark via-burgundy to-[#471221]"
          />
        )}

        {/* Rich warm burgundy gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#240a13]/92 via-[#491324]/65 to-[#240a13]/58"
        />

        {/* Subtle inner gold hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-2xl border border-gold/25"
        />

        <div className="relative z-10 flex items-center justify-between">
          <Logo variant="light" showTagline />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 bg-ivory/10 px-3.5 py-1.5 text-xs font-medium text-ivory/90 hover:bg-ivory/20 transition-colors backdrop-blur-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
            Home
          </Link>
        </div>

        <div className="relative z-10 space-y-6">
          <blockquote className="space-y-3">
            <p className="font-[family-name:var(--font-cormorant)] italic text-[28px] xl:text-[32px] leading-snug text-ivory">
              &ldquo;A great marriage is not merely finding the right person—it
              is beginning with trust, dignity, and shared purpose.&rdquo;
            </p>
            <footer className="text-xs uppercase tracking-[0.2em] text-gold-light">
              Aurelia Matchmaking Standard
            </footer>
          </blockquote>

          <div className="space-y-3 pt-4 border-t border-ivory/15 text-sm text-ivory/85">
            <p className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-gold-light shrink-0" strokeWidth={1.6} />
              Every account verified with phone &amp; email OTP
            </p>
            <p className="flex items-center gap-2.5">
              <Lock className="h-4 w-4 text-gold-light shrink-0" strokeWidth={1.6} />
              Photos &amp; contacts remain private under your control
            </p>
            <p className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-gold-light shrink-0" strokeWidth={1.6} />
              Designed respectfully for both individuals &amp; families
            </p>
          </div>
        </div>
      </aside>

      {/* Right Form Area */}
      <main className="lg:col-span-7 xl:col-span-7 flex flex-col justify-between px-4 py-8 sm:px-8 lg:px-14 xl:px-20">
        {/* Mobile Top Header */}
        <div className="flex items-center justify-between lg:hidden mb-8">
          <Logo />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-burgundy transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            Home
          </Link>
        </div>

        <div className="mx-auto w-full max-w-[480px] my-auto py-4">
          <div className="mb-7 space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Private Member Access
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-[34px] font-semibold text-charcoal leading-tight">
              {title}
            </h1>
            <p className="text-sm text-muted leading-relaxed">{subtitle}</p>
          </div>

          {children}

          {footerPrompt && (
            <div className="mt-7 pt-6 border-t border-border text-center text-sm text-muted">
              {footerPrompt}
            </div>
          )}
        </div>

        <p className="mt-8 text-center text-xs text-subtle">
          Protected by industry-standard encryption &middot;{" "}
          <Link href="/privacy" className="underline hover:text-burgundy">
            Privacy Policy
          </Link>{" "}
          &middot;{" "}
          <Link href="/terms" className="underline hover:text-burgundy">
            Terms
          </Link>
        </p>
      </main>
    </div>
  );
}
