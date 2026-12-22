"use client";

import * as React from "react";
import Link from "next/link";
import { Quote, MapPin, CalendarHeart, ArrowRight } from "lucide-react";
import { profileService } from "@/lib/services/profileService";
import type { SuccessStory } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge, Button, Modal } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";

const CATEGORIES = [
  "All",
  "Long Distance",
  "Family Introduced",
  "Same City",
  "Global Match",
] as const;

function StoryImg({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [error, setError] = React.useState(false);

  if (error) {
    return (
      <div
        className={cn(
          "flex h-full w-full items-center justify-center bg-gradient-to-br from-burgundy-soft via-beige to-gold-soft px-4 text-center",
          className
        )}
      >
        <span className="font-serif italic text-2xl text-burgundy/75">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setError(true)}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

export function StoriesExperience() {
  const allStories = profileService.getStories();
  const [category, setCategory] = React.useState<string>("All");
  const [activeStory, setActiveStory] = React.useState<SuccessStory | null>(null);

  const featured = allStories[0];
  const filtered =
    category === "All"
      ? allStories
      : allStories.filter((s) => s.category === category);

  return (
    <div className="bg-ivory">
      {/* Hero */}
      <section className="border-b border-border bg-beige/60 py-14 md:py-20">
        <div className="container-luxury text-center max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Real Unions
            </span>
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-tight text-charcoal">
            Stories of{" "}
            <span className="italic font-medium text-burgundy">
              Enduring Harmony
            </span>
          </h1>
          <p className="text-[15px] sm:text-base text-muted leading-relaxed">
            Celebrating couples and families whose forever stories began with a
            respectful introduction on Aurelia.
          </p>
        </div>
      </section>

      {/* Featured Story Highlight */}
      <section className="container-luxury py-12 md:py-16 space-y-12">
        {featured && (
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl border border-gold/50 bg-surface shadow-[var(--shadow-card)]">
              <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto bg-beige overflow-hidden">
                <StoryImg src={featured.photoUrl} alt={featured.coupleName} />
              </div>
              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="gold">Featured Story</Badge>
                  <Badge variant="outline">{featured.category}</Badge>
                </div>
                <Quote className="h-8 w-8 text-gold" strokeWidth={1.3} />
                <p className="font-[family-name:var(--font-cormorant)] italic text-2xl sm:text-[28px] leading-snug text-charcoal">
                  &ldquo;{featured.quote}&rdquo;
                </p>
                <p className="text-sm text-muted leading-relaxed">
                  {featured.story}
                </p>
                <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-burgundy">
                      {featured.coupleName}
                    </h2>
                    <p className="text-xs text-muted flex items-center gap-1.5 mt-0.5">
                      <MapPin className="h-3.5 w-3.5 text-gold-dark" />
                      {featured.location} &middot; {featured.weddingDate}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveStory(featured)}
                  >
                    Read Full Story
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer",
                category === cat
                  ? "border-burgundy bg-burgundy text-ivory"
                  : "border-border bg-surface text-muted hover:border-gold hover:text-charcoal"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filtered.map((story, idx) => (
            <Reveal key={story.id} delay={idx * 0.06}>
              <article
                onClick={() => setActiveStory(story)}
                className="group cursor-pointer flex flex-col h-full overflow-hidden rounded-2xl bg-surface border border-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] hover:border-gold/60 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-beige">
                  <StoryImg
                    src={story.photoUrl}
                    alt={story.coupleName}
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-ivory/92 text-charcoal border-gold/50">
                      {story.category}
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-[family-name:var(--font-cormorant)] italic text-[21px] leading-snug text-charcoal mb-3">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                  <p className="text-sm text-muted leading-relaxed line-clamp-2 mb-5">
                    {story.story}
                  </p>
                  <div className="mt-auto pt-4 border-t border-border/80 flex items-center justify-between gap-3">
                    <h3 className="font-serif text-lg font-semibold text-burgundy">
                      {story.coupleName}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                      <CalendarHeart className="h-3.5 w-3.5 text-gold-dark" />
                      {story.weddingDate}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="rounded-3xl bg-burgundy text-ivory border border-gold/40 p-8 sm:p-12 text-center space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
            Ready to Write Your Own Story?
          </h2>
          <p className="text-sm sm:text-base text-ivory/80 max-w-xl mx-auto">
            Create a private, verified profile today and discover someone who
            shares your dreams, values, and vision of life.
          </p>
          <div className="pt-2">
            <Link href="/register">
              <Button variant="gold" size="lg">
                Get Started Today
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Story Detail Reader Modal */}
      <Modal
        open={Boolean(activeStory)}
        onClose={() => setActiveStory(null)}
        title={activeStory?.coupleName}
        description={
          activeStory
            ? `${activeStory.location} · Married ${activeStory.weddingDate}`
            : undefined
        }
        size="lg"
      >
        {activeStory && (
          <div className="space-y-5">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-beige">
              <StoryImg src={activeStory.photoUrl} alt={activeStory.coupleName} />
            </div>
            <p className="font-[family-name:var(--font-cormorant)] italic text-2xl leading-snug text-burgundy">
              &ldquo;{activeStory.quote}&rdquo;
            </p>
            <p className="text-[15px] text-charcoal/85 leading-[1.8]">
              {activeStory.story}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
