"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown, Search, HelpCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { profileService } from "@/lib/services/profileService";
import { cn } from "@/lib/utils";
import { Button, Card, EmptyState } from "@/components/ui";

const CATEGORIES = [
  "All",
  "Getting Started",
  "Privacy & Trust",
  "Matching",
  "Membership",
] as const;

export function FaqAccordionSection() {
  const faqs = profileService.getFaqs();
  const [category, setCategory] = React.useState<string>("All");
  const [query, setQuery] = React.useState("");
  const [openId, setOpenId] = React.useState<string | null>(faqs[0]?.id ?? null);

  const filtered = faqs.filter((item) => {
    const matchesCat = category === "All" || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="bg-ivory">
      <section className="border-b border-border bg-beige/60 py-14 md:py-20">
        <div className="container-luxury text-center max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Help &amp; Guidance
            </span>
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-tight text-charcoal">
            Frequently Asked{" "}
            <span className="italic font-medium text-burgundy">Questions</span>
          </h1>
          <div className="relative mx-auto max-w-md pt-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 mt-0.5 h-4 w-4 text-muted"
              strokeWidth={1.6}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search verification, privacy, membership…"
              aria-label="Search FAQs"
              className="h-12 w-full rounded-xl border border-border-strong bg-surface pl-11 pr-4 text-sm text-charcoal placeholder:text-subtle shadow-[var(--shadow-soft)] focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/12"
            />
          </div>
        </div>
      </section>

      <section className="container-luxury py-12 md:py-16 max-w-3xl space-y-8">
        {/* Category Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-xs sm:text-sm font-medium transition-all cursor-pointer",
                category === cat
                  ? "border-burgundy bg-burgundy text-ivory"
                  : "border-border bg-surface text-muted hover:border-gold hover:text-charcoal"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={<HelpCircle className="h-6 w-6" strokeWidth={1.5} />}
            title="No matching questions found"
            description="Try a simpler keyword or reach out directly to our concierge advisors."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
              >
                Reset Search
              </Button>
            }
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <Card
                  key={item.id}
                  className={cn(
                    "overflow-hidden transition-colors",
                    isOpen && "border-gold/70 shadow-[var(--shadow-card)]"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-dark">
                        {item.category}
                      </span>
                      <h2 className="font-serif text-lg sm:text-xl font-semibold text-charcoal">
                        {item.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-burgundy transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      strokeWidth={1.7}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border/80 px-6 pb-6 pt-4 text-sm text-charcoal/85 leading-relaxed">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              );
            })}
          </div>
        )}

        <Card variant="beige" className="p-7 text-center space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-charcoal">
            Still have a question?
          </h2>
          <p className="text-sm text-muted">
            Our dedicated member care team responds discreetly within one
            business day.
          </p>
          <div className="pt-1">
            <Link href="/contact">
              <Button variant="primary">Contact Concierge</Button>
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
}
