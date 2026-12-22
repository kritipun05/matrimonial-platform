"use client";

import {
  ShieldCheck,
  Lock,
  Sparkles,
  Users,
  MessageSquareLock,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const PILLARS = [
  {
    title: "Verified Profiles",
    description:
      "Multi-step phone, email, and optional identity verification reviewed by our Trust team before awarding the gold seal.",
    icon: ShieldCheck,
  },
  {
    title: "Privacy Protection",
    description:
      "Control who sees your photographs and keep personal contact details masked until mutual acceptance.",
    icon: Lock,
  },
  {
    title: "Smart Matching",
    description:
      "Compatibility insights anchored in values, education, lifestyle, and family outlook—never shallow swipes.",
    icon: Sparkles,
  },
  {
    title: "Trusted Community",
    description:
      "A dignified network of sincere individuals and families seeking lifelong marriage across the globe.",
    icon: Users,
  },
  {
    title: "Secure Communication",
    description:
      "Encrypted private conversations and discreet reporting tools keep every interaction calm and respectful.",
    icon: MessageSquareLock,
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-24 bg-ivory">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Editorial Left Intro */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
                The Aurelia Standard
              </span>
            </div>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-tight text-charcoal">
              Why Discerning Families{" "}
              <span className="italic font-medium text-burgundy">Choose Us</span>
            </h2>
            <p className="text-[15px] text-muted leading-relaxed">
              Every detail of our platform is crafted around trust, discretion,
              and genuine intent—offering a serene sanctuary far removed from
              casual dating applications.
            </p>

            {/* Quiet Stat Summary */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="rounded-2xl bg-beige/70 border border-border p-4">
                <p className="font-serif text-3xl font-semibold text-burgundy tabular-nums">
                  98%
                </p>
                <p className="mt-1 text-xs text-muted leading-snug">
                  Phone &amp; ID screened member profiles
                </p>
              </div>
              <div className="rounded-2xl bg-beige/70 border border-border p-4">
                <p className="font-serif text-3xl font-semibold text-burgundy tabular-nums">
                  40+
                </p>
                <p className="mt-1 text-xs text-muted leading-snug">
                  Global cities with active family communities
                </p>
              </div>
            </div>
          </Reveal>

          {/* 5 Pillars Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal
                  key={pillar.title}
                  delay={idx * 0.06}
                  className={idx === 4 ? "sm:col-span-2" : ""}
                >
                  <div className="group flex gap-4 rounded-2xl bg-surface border border-border p-6 h-full shadow-[var(--shadow-soft)] hover:border-gold/65 hover:shadow-[var(--shadow-card)] transition-all duration-300">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-burgundy-soft border border-gold/40 text-burgundy transition-colors duration-300 group-hover:bg-burgundy group-hover:text-gold-light">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-serif text-xl font-semibold text-charcoal">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
