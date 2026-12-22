"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Minus, ArrowRight, Crown } from "lucide-react";
import { profileService } from "@/lib/services/profileService";
import { cn, formatPrice } from "@/lib/utils";
import { Badge, Button } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";

export function MembershipPlans() {
  const plans = profileService.getPlans();
  const [billing, setBilling] = React.useState<"monthly" | "annual">("annual");

  return (
    <section id="membership" className="py-20 md:py-24 bg-ivory scroll-mt-20">
      <div className="container-luxury">
        <Reveal className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Membership Tiers
            </span>
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-tight text-charcoal">
            Invest in a{" "}
            <span className="italic font-medium text-burgundy">
              Timeless Beginning
            </span>
          </h2>
          <p className="text-[15px] text-muted leading-relaxed">
            Transparent plans thoughtfully structured for every stage of your
            search—from quiet exploration to bespoke concierge matchmaking.
          </p>

          {/* Clean Billing Toggle */}
          <div className="pt-2 inline-flex items-center rounded-full border border-border bg-beige/70 p-1">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={cn(
                "rounded-full px-5 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer",
                billing === "monthly"
                  ? "bg-surface text-burgundy shadow-sm"
                  : "text-muted hover:text-charcoal"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("annual")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer",
                billing === "annual"
                  ? "bg-burgundy text-ivory shadow-sm"
                  : "text-muted hover:text-charcoal"
              )}
            >
              Annual
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                  billing === "annual"
                    ? "bg-gold text-charcoal"
                    : "bg-gold-soft text-gold-dark"
                )}
              >
                Save 30%
              </span>
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {plans.map((plan, idx) => {
            const price =
              billing === "annual"
                ? plan.priceAnnual
                : plan.priceMonthly;
            const monthlyEquiv =
              billing === "annual" && plan.priceAnnual > 0
                ? Math.round(plan.priceAnnual / 12)
                : null;
            const isHighlighted = Boolean(plan.highlighted);
            const isElite = plan.id === "elite";

            return (
              <Reveal key={plan.id} delay={idx * 0.08} className="flex">
                <div
                  className={cn(
                    "relative flex w-full flex-col rounded-2xl p-7 sm:p-8 transition-all duration-300",
                    isHighlighted
                      ? "bg-burgundy text-ivory border-2 border-gold shadow-[var(--shadow-elevated)] lg:-translate-y-2"
                      : isElite
                      ? "bg-surface text-charcoal border border-gold/65 shadow-[var(--shadow-card)]"
                      : "bg-surface text-charcoal border border-border shadow-[var(--shadow-soft)]"
                  )}
                >
                  {/* Top Badge */}
                  {plan.badge && (
                    <div className="mb-4">
                      <Badge
                        variant={isHighlighted ? "gold" : "burgundy"}
                        size="sm"
                        className={
                          isHighlighted
                            ? "bg-gold text-charcoal border-gold-light"
                            : ""
                        }
                      >
                        {isElite && <Crown className="h-3 w-3" strokeWidth={1.7} />}
                        {plan.badge}
                      </Badge>
                    </div>
                  )}

                  <h3
                    className={cn(
                      "font-serif text-2xl font-semibold",
                      isHighlighted ? "text-ivory" : "text-charcoal"
                    )}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-sm leading-relaxed",
                      isHighlighted ? "text-ivory/80" : "text-muted"
                    )}
                  >
                    {plan.tagline}
                  </p>

                  {/* Pricing */}
                  <div
                    className={cn(
                      "my-6 pb-6 border-b",
                      isHighlighted ? "border-ivory/15" : "border-border"
                    )}
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={cn(
                          "font-serif text-4xl font-semibold tabular-nums",
                          isHighlighted ? "text-gold-light" : "text-burgundy"
                        )}
                      >
                        {formatPrice(price)}
                      </span>
                      {price > 0 && (
                        <span
                          className={cn(
                            "text-sm",
                            isHighlighted ? "text-ivory/75" : "text-muted"
                          )}
                        >
                          / {billing === "annual" ? "year" : "month"}
                        </span>
                      )}
                    </div>
                    <p
                      className={cn(
                        "mt-1 text-xs h-4",
                        isHighlighted ? "text-gold-light/85" : "text-gold-dark"
                      )}
                    >
                      {monthlyEquiv
                        ? `Equivalent to $${monthlyEquiv}/month billed annually`
                        : price === 0
                        ? "No credit card required"
                        : "Flexible renewal, cancel anytime"}
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.slice(0, 7).map((feature) => (
                      <li
                        key={feature.label}
                        className={cn(
                          "flex items-start gap-2.5 text-sm leading-snug",
                          !feature.included &&
                            (isHighlighted ? "text-ivory/40" : "text-subtle")
                        )}
                      >
                        {feature.included ? (
                          <Check
                            className={cn(
                              "h-4 w-4 shrink-0 mt-0.5",
                              isHighlighted ? "text-gold-light" : "text-burgundy"
                            )}
                            strokeWidth={2}
                          />
                        ) : (
                          <Minus
                            className="h-4 w-4 shrink-0 mt-0.5 opacity-60"
                            strokeWidth={1.6}
                          />
                        )}
                        <span>{feature.label}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href={plan.id === "free" ? "/register" : "/membership"}>
                    <Button
                      variant={isHighlighted ? "gold" : isElite ? "primary" : "outline"}
                      size="lg"
                      fullWidth
                    >
                      {plan.ctaLabel}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                    </Button>
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-10 text-center">
          <Link
            href="/membership"
            className="text-sm font-medium text-burgundy underline decoration-gold underline-offset-4 hover:text-burgundy-dark transition-colors"
          >
            Compare all plan features in detail
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
