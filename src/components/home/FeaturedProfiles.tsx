"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profileService } from "@/lib/services/profileService";
import { ProfileCard } from "@/components/profiles/ProfileCard";
import { Button } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedProfiles() {
  const featured = profileService.getFeatured(4);

  return (
    <section className="py-20 md:py-24 bg-ivory">
      <div className="container-luxury">
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
                Curated Introductions
              </span>
            </div>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-tight text-charcoal">
              Featured{" "}
              <span className="italic font-medium text-burgundy">Profiles</span>
            </h2>
            <p className="text-[15px] text-muted leading-relaxed">
              Meet accomplished, verified individuals from discerning families who
              are ready for a sincere and lasting partnership.
            </p>
          </div>
          <Link href="/search" className="shrink-0">
            <Button variant="outline">
              Explore All Profiles
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Button>
          </Link>
        </Reveal>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((profile, idx) => (
            <Reveal key={profile.id} delay={idx * 0.06}>
              <ProfileCard profile={profile} className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
