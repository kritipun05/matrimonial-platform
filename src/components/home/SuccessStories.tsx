"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Quote, MapPin, CalendarHeart } from "lucide-react";
import { profileService } from "@/lib/services/profileService";
import { Badge, Button } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";

function StoryCardImage({ src, alt }: { src: string; alt: string }) {
  const [error, setError] = React.useState(false);

  if (error) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-burgundy-soft via-beige to-gold-soft">
        <span className="font-serif italic text-xl text-burgundy/70">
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
      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
    />
  );
}

export function SuccessStories() {
  const stories = profileService.getStories().slice(0, 2);

  return (
    <section className="py-20 md:py-24 bg-beige/75 border-y border-border">
      <div className="container-luxury">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
                Real Unions
              </span>
            </div>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-tight text-charcoal">
              Cherished{" "}
              <span className="italic font-medium text-burgundy">
                Success Stories
              </span>
            </h2>
            <p className="text-[15px] text-muted leading-relaxed">
              Every introduction holds the promise of a lifetime. Read how
              couples and families discovered enduring harmony on Aurelia.
            </p>
          </div>
          <Link href="/stories" className="shrink-0">
            <Button variant="outline">
              Read All Stories
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Button>
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {stories.map((story, idx) => (
            <Reveal key={story.id} delay={idx * 0.08}>
              <article className="group flex flex-col h-full overflow-hidden rounded-2xl bg-surface border border-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] hover:border-gold/60 transition-all duration-300">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-beige">
                  <StoryCardImage src={story.photoUrl} alt={story.coupleName} />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-ivory/92 text-charcoal border-gold/50 backdrop-blur-sm">
                      {story.category}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <Quote
                    className="h-6 w-6 text-gold mb-3"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <p className="font-[family-name:var(--font-cormorant)] italic text-[21px] sm:text-[23px] leading-snug text-charcoal mb-4">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                  <p className="text-sm text-muted leading-relaxed mb-6">
                    {story.story}
                  </p>

                  <div className="mt-auto pt-4 border-t border-border/80 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-burgundy">
                        {story.coupleName}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                        <MapPin className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.6} />
                        {story.location}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 text-xs font-medium text-charcoal border border-gold/40 whitespace-nowrap">
                      <CalendarHeart className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.7} />
                      {story.weddingDate}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
