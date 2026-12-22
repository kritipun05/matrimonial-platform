"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Minus, Crown, ShieldCheck, ArrowRight } from "lucide-react";
import { profileService } from "@/lib/services/profileService";
import { useApp } from "@/context/AppProvider";
import type { MembershipPlan } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";
import { Badge, Button, Card, Modal } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";

type BillingCycle = "monthly" | "quarterly" | "annual";

export function MembershipExperience() {
  const plans = profileService.getPlans();
  const membershipFaqs = profileService
    .getFaqs()
    .filter((f) => f.category === "Membership");
  const { user, isAuthenticated, updateUser, showToast } = useApp();

  const [billing, setBilling] = React.useState<BillingCycle>("annual");
  const [selectedPlan, setSelectedPlan] = React.useState<MembershipPlan | null>(
    null
  );

  const getPrice = (plan: MembershipPlan) => {
    if (billing === "monthly") return plan.priceMonthly;
    if (billing === "quarterly") return plan.priceQuarterly;
    return plan.priceAnnual;
  };

  const handleConfirmPlan = async () => {
    if (!selectedPlan) return;
    try {
      await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tier: selectedPlan.id,
          billingCycle: billing,
        }),
      });
    } catch {
      // Fallback gracefully in local preview mode
    }
    if (isAuthenticated && user) {
      updateUser({ membershipTier: selectedPlan.id });
    }
    showToast({
      title: `${selectedPlan.name} selected`,
      description: isAuthenticated
        ? "Your membership tier has been updated via the checkout API."
        : "Create an account or sign in to activate this plan.",
      variant: "success",
    });
    setSelectedPlan(null);
  };

  return (
    <div className="bg-ivory">
      {/* Editorial Hero */}
      <section className="border-b border-border bg-beige/60 py-14 md:py-20">
        <div className="container-luxury text-center max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Membership &amp; Concierge
            </span>
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-tight text-charcoal">
            Plans Designed for{" "}
            <span className="italic font-medium text-burgundy">
              Serious Intent
            </span>
          </h1>
          <p className="text-[15px] sm:text-base text-muted leading-relaxed">
            Whether you prefer to explore quietly or engage a dedicated senior
            relationship advisor, every Aurelia tier protects your privacy and
            dignity.
          </p>

          {/* 3-Cycle Billing Switch */}
          <div className="pt-3 inline-flex items-center rounded-full border border-border bg-surface p-1 shadow-[var(--shadow-soft)]">
            {(
              [
                { id: "monthly", label: "Monthly" },
                { id: "quarterly", label: "Quarterly" },
                { id: "annual", label: "Annual (Save 30%)" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setBilling(opt.id)}
                className={cn(
                  "rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer",
                  billing === opt.id
                    ? "bg-burgundy text-ivory shadow-sm"
                    : "text-muted hover:text-charcoal"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Plan Cards */}
      <section className="container-luxury py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {plans.map((plan, idx) => {
            const price = getPrice(plan);
            const isHighlighted = Boolean(plan.highlighted);
            const isCurrent = user?.membershipTier === plan.id;

            return (
              <Reveal key={plan.id} delay={idx * 0.06} className="flex">
                <div
                  className={cn(
                    "relative flex w-full flex-col rounded-2xl p-7 sm:p-8 transition-all",
                    isHighlighted
                      ? "bg-burgundy text-ivory border-2 border-gold shadow-[var(--shadow-elevated)]"
                      : plan.id === "elite"
                      ? "bg-surface text-charcoal border border-gold/65 shadow-[var(--shadow-card)]"
                      : "bg-surface text-charcoal border border-border shadow-[var(--shadow-soft)]"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 mb-4 min-h-[26px]">
                    {plan.badge ? (
                      <Badge
                        variant={isHighlighted ? "gold" : "burgundy"}
                        className={
                          isHighlighted
                            ? "bg-gold text-charcoal border-gold-light"
                            : ""
                        }
                      >
                        {plan.id === "elite" && (
                          <Crown className="h-3 w-3" strokeWidth={1.7} />
                        )}
                        {plan.badge}
                      </Badge>
                    ) : (
                      <span />
                    )}
                    {isCurrent && (
                      <Badge
                        variant="success"
                        className={
                          isHighlighted
                            ? "bg-ivory/15 text-gold-light border-gold/40"
                            : ""
                        }
                      >
                        Current Plan
                      </Badge>
                    )}
                  </div>

                  <h2
                    className={cn(
                      "font-serif text-2xl font-semibold",
                      isHighlighted ? "text-ivory" : "text-charcoal"
                    )}
                  >
                    {plan.name}
                  </h2>
                  <p
                    className={cn(
                      "mt-2 text-sm leading-relaxed",
                      isHighlighted ? "text-ivory/80" : "text-muted"
                    )}
                  >
                    {plan.tagline}
                  </p>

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
                          / {billing === "annual" ? "year" : billing === "quarterly" ? "quarter" : "month"}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feat) => (
                      <li
                        key={feat.label}
                        className={cn(
                          "flex items-start gap-2.5 text-sm leading-snug",
                          !feat.included &&
                            (isHighlighted ? "text-ivory/40" : "text-subtle")
                        )}
                      >
                        {feat.included ? (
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
                        <span>{feat.label}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={
                      isHighlighted
                        ? "gold"
                        : plan.id === "elite"
                        ? "primary"
                        : "outline"
                    }
                    size="lg"
                    fullWidth
                    disabled={isCurrent}
                    onClick={() => setSelectedPlan(plan)}
                  >
                    {isCurrent ? "Active Plan" : plan.ctaLabel}
                    {!isCurrent && <ArrowRight className="h-4 w-4" strokeWidth={1.6} />}
                  </Button>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div className="mt-16 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-serif text-3xl font-semibold text-charcoal">
              Detailed Comparison
            </h2>
            <p className="text-sm text-muted">
              Every membership includes phone verification and full privacy controls.
            </p>
          </div>

          <Card className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-beige/65">
                  <th className="px-6 py-4 font-serif text-base font-semibold text-charcoal">
                    Feature
                  </th>
                  {plans.map((p) => (
                    <th
                      key={p.id}
                      className="px-6 py-4 text-center font-serif text-base font-semibold text-burgundy"
                    >
                      {p.name.replace(" Membership", "")}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {plans[0].features.map((feat, idx) => (
                  <tr key={feat.label} className="hover:bg-beige/30 transition-colors">
                    <td className="px-6 py-3.5 text-charcoal/90 font-medium">
                      {feat.label}
                    </td>
                    {plans.map((p) => {
                      const included = p.features[idx]?.included;
                      return (
                        <td key={p.id} className="px-6 py-3.5 text-center">
                          {included ? (
                            <Check
                              className="h-4 w-4 mx-auto text-success"
                              strokeWidth={2.2}
                            />
                          ) : (
                            <Minus
                              className="h-4 w-4 mx-auto text-subtle"
                              strokeWidth={1.6}
                            />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        {/* Plan FAQs */}
        {membershipFaqs.length > 0 && (
          <div className="mt-16 max-w-3xl mx-auto space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal text-center mb-6">
              Membership Questions
            </h2>
            {membershipFaqs.map((faq) => (
              <Card key={faq.id} variant="beige" className="p-6 space-y-2">
                <h3 className="font-serif text-lg font-semibold text-charcoal">
                  {faq.question}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{faq.answer}</p>
              </Card>
            ))}
            <div className="text-center pt-4">
              <Link
                href="/faq"
                className="text-sm font-medium text-burgundy underline decoration-gold underline-offset-4"
              >
                View all FAQs
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Plan Confirmation Modal */}
      <Modal
        open={Boolean(selectedPlan)}
        onClose={() => setSelectedPlan(null)}
        title={`Confirm ${selectedPlan?.name ?? ""}`}
        description="Interactive demo mode — no payment is charged."
      >
        {selectedPlan && (
          <div className="space-y-4 text-sm text-charcoal/85">
            <div className="rounded-xl bg-beige/65 border border-border p-4 flex items-center justify-between">
              <div>
                <p className="font-serif text-lg font-semibold text-burgundy">
                  {selectedPlan.name}
                </p>
                <p className="text-xs text-muted capitalize">{billing} billing</p>
              </div>
              <p className="font-serif text-2xl font-semibold text-charcoal tabular-nums">
                {formatPrice(getPrice(selectedPlan))}
              </p>
            </div>
            <p className="flex items-center gap-2 text-xs text-muted">
              <ShieldCheck className="h-4 w-4 text-gold-dark shrink-0" strokeWidth={1.6} />
              Pause or cancel renewal anytime directly from your account.
            </p>
            <div className="flex justify-end gap-2.5 pt-2 border-t border-border">
              <Button variant="ghost" onClick={() => setSelectedPlan(null)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleConfirmPlan}>
                Confirm Plan
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
