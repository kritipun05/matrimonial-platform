"use client";

import Link from "next/link";
import { UserPlus, Compass, MessageCircleHeart, Gem, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  {
    numeral: "01",
    title: "Create Your Profile",
    description:
      "Share your story, family heritage, aspirations, and partner preferences with full control over photo privacy.",
    icon: UserPlus,
  },
  {
    numeral: "02",
    title: "Discover Compatible Matches",
    description:
      "Explore thoughtfully curated, verified introductions aligned with your lifestyle, values, and vision of home.",
    icon: Compass,
  },
  {
    numeral: "03",
    title: "Connect and Communicate",
    description:
      "Send polite interests or personalized family notes, and converse privately once mutual interest is accepted.",
    icon: MessageCircleHeart,
  },
  {
    numeral: "04",
    title: "Find Your Life Partner",
    description:
      "Move forward with confidence and clarity toward a joyful, lifelong commitment cherished by both families.",
    icon: Gem,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 md:py-24 bg-beige border-y border-border scroll-mt-20"
    >
      <div className="container-luxury">
        <Reveal className="text-center max-w-2xl mx-auto space-y-3 mb-14 md:mb-16">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Your Journey
            </span>
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-tight text-charcoal">
            How It{" "}
            <span className="italic font-medium text-burgundy">Works</span>
          </h2>
          <p className="text-[15px] text-muted leading-relaxed">
            A calm, dignified four-step path designed to honor both personal
            connection and family harmony.
          </p>
        </Reveal>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
          {/* Desktop thin gold connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-gold to-transparent"
          />

          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.numeral} delay={idx * 0.08}>
                <div className="relative flex flex-col items-center text-center rounded-2xl bg-ivory border border-border p-7 h-full shadow-[var(--shadow-soft)] hover:border-gold/70 hover:shadow-[var(--shadow-card)] transition-all duration-300">
                  <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-burgundy text-gold-light border-2 border-gold/60 shadow-[var(--shadow-soft)]">
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                    <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-charcoal tabular-nums">
                      {step.numeral}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <Link href="/register">
            <Button variant="primary" size="lg">
              Begin Your Profile Today
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </Button>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
