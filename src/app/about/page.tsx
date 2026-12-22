import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  HeartHandshake,
  Users,
  Sparkles,
  ArrowRight,
  Globe2,
} from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Badge, Button, Card } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the philosophy, trust standards, and family-respectful ethos behind Aurelia Matrimony.",
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Authenticity First",
    description:
      "Every member completes email and phone OTP verification, with manual identity and family checks available for added assurance.",
  },
  {
    icon: Lock,
    title: "Uncompromising Privacy",
    description:
      "Your photographs and contact details stay completely under your control. Personal information is shared only upon mutual acceptance.",
  },
  {
    icon: HeartHandshake,
    title: "Dignified Introductions",
    description:
      "We purposefully design against casual swiping—favoring thoughtful biographies, shared values, and calm, unhurried conversations.",
  },
  {
    icon: Users,
    title: "Built for Families & Individuals",
    description:
      "Whether you are searching personally or alongside parents and siblings, Aurelia supports transparent, respectful family involvement.",
  },
];

const MILESTONES = [
  { value: "40+", label: "Global Cities Represented" },
  { value: "98%", label: "Verified Member Screening" },
  { value: "100%", label: "Private Contact Protection" },
  { value: "24/7", label: "Discreet Trust & Safety Support" },
];

export default function AboutPage() {
  return (
    <PageShell>
      <div className="bg-ivory">
        {/* Editorial Hero */}
        <section className="border-b border-border bg-beige/60 py-14 md:py-20">
          <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Our Philosophy
                </span>
              </div>
              <h1 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-tight text-charcoal">
                Where Timeless Values Meet{" "}
                <span className="italic font-medium text-burgundy">
                  Modern Matchmaking
                </span>
              </h1>
              <p className="text-[15px] sm:text-base text-muted leading-relaxed max-w-2xl">
                {SITE_CONFIG.fullName} was created for discerning individuals
                and families who believe choosing a life partner deserves
                privacy, warmth, and genuine care—never the noise of casual
                dating apps.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/register">
                  <Button variant="primary" size="lg">
                    Begin Your Profile
                    <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg">
                    Speak With Concierge
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-gold/50 bg-surface shadow-[var(--shadow-card)] aspect-[4/3]">
                <img
                  src="/images/stories/couple-2.jpg"
                  alt="Couple sharing warm conversation in sunlit courtyard"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Quiet Stats Strip */}
        <section className="border-b border-border bg-surface py-10">
          <div className="container-luxury grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {MILESTONES.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-burgundy tabular-nums">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm text-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Values */}
        <section className="container-luxury py-16 md:py-20 space-y-12">
          <Reveal className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="gold">
              <Sparkles className="h-3 w-3" strokeWidth={1.7} />
              What Guides Us
            </Badge>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
              Our Guiding Principles
            </h2>
            <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
              Every feature, privacy default, and verification step is shaped
              around trust and lasting compatibility.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 0.06}>
                  <Card hoverable className="p-7 h-full flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-burgundy-soft border border-gold/40 text-burgundy">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl font-semibold text-charcoal">
                        {val.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Global Community / Concierge Banner */}
        <section className="container-luxury pb-20">
          <div className="rounded-3xl bg-burgundy text-ivory border border-gold/40 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                <Globe2 className="h-4 w-4" strokeWidth={1.6} />
                Global Presence, Personal Touch
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
                Connecting Families Across Continents
              </h2>
              <p className="text-sm sm:text-base text-ivory/80 leading-relaxed max-w-2xl">
                From New York and London to Dubai, Toronto, Singapore, and
                Mumbai, our senior concierge advisors help sincere members
                navigate every step with discretion and warmth.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link href="/membership">
                <Button variant="gold" size="lg">
                  Explore Concierge Plans
                  <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
