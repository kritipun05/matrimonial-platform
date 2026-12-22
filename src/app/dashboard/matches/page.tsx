"use client";

import * as React from "react";
import Link from "next/link";
import { Sparkles, SlidersHorizontal } from "lucide-react";
import { useApp } from "@/context/AppProvider";
import { profileService } from "@/lib/services/profileService";
import { calculateCompatibility } from "@/lib/utils";
import { ProfileCard } from "@/components/profiles/ProfileCard";
import { Badge, Button, Card } from "@/components/ui";

export default function RecommendedMatchesPage() {
  const { user } = useApp();

  const matches = React.useMemo(() => {
    return profileService
      .getAll()
      .filter((p) => (user ? p.gender !== user.gender : true))
      .map((profile) => ({
        profile,
        score: calculateCompatibility(user, profile),
      }))
      .sort((a, b) => b.score - a.score);
  }, [user]);

  return (
    <div className="space-y-6">
      <Card variant="luxury" className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="gold">
            <Sparkles className="h-3 w-3" strokeWidth={1.7} />
            Curated For You
          </Badge>
          <h1 className="font-serif text-3xl font-semibold text-charcoal">
            Recommended Matches
          </h1>
          <p className="text-sm text-muted">
            Ranked by compatibility across age, education, values, lifestyle,
            and partner preferences.
          </p>
        </div>
        <Link href="/search" className="shrink-0">
          <Button variant="outline" size="sm">
            <SlidersHorizontal className="h-4 w-4" strokeWidth={1.6} />
            Refine in Search
          </Button>
        </Link>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {matches.map(({ profile, score }) => (
          <div key={profile.id} className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-medium text-gold-dark tabular-nums">
                {score}% Compatibility Match
              </span>
              {profile.verified && (
                <span className="text-[11px] text-success font-medium">
                  Screened &amp; Verified
                </span>
              )}
            </div>
            <ProfileCard profile={profile} />
          </div>
        ))}
      </div>
    </div>
  );
}
