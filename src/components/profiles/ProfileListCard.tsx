"use client";

import * as React from "react";
import Link from "next/link";
import {
  MapPin,
  Briefcase,
  GraduationCap,
  Heart,
  Bookmark,
  Check,
  Sparkles,
} from "lucide-react";
import type { Profile } from "@/lib/types";
import { cn, calculateCompatibility, formatHeight, getInitials } from "@/lib/utils";
import { useApp } from "@/context/AppProvider";
import { Badge, VerifiedBadge, Button } from "@/components/ui";

export function ProfileListCard({ profile }: { profile: Profile }) {
  const {
    user,
    getInterestForProfile,
    sendInterest,
    isShortlisted,
    toggleShortlist,
  } = useApp();

  const [imgError, setImgError] = React.useState(false);
  const interest = getInterestForProfile(profile.id);
  const shortlisted = isShortlisted(profile.id);
  const compatibility = calculateCompatibility(user, profile);

  return (
    <article className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl bg-surface border border-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] hover:border-gold/60 transition-all duration-300">
      {/* Left Portrait */}
      <div className="relative sm:w-52 md:w-60 shrink-0 aspect-[4/3.6] sm:aspect-auto bg-beige overflow-hidden">
        {!imgError ? (
          <img
            src={profile.photoUrl}
            alt={`${profile.name}, ${profile.age}`}
            onError={() => setImgError(true)}
            className={cn(
              "h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]",
              profile.photoPrivacy === "request" && "blur-md scale-105"
            )}
          />
        ) : (
          <div className="flex h-full w-full min-h-[200px] items-center justify-center bg-gradient-to-br from-beige via-burgundy-soft to-gold-soft">
            <span className="font-serif text-4xl font-semibold text-burgundy/70">
              {getInitials(profile.name)}
            </span>
          </div>
        )}
        <button
          type="button"
          onClick={() => toggleShortlist(profile.id)}
          aria-label={shortlisted ? "Remove from shortlist" : "Add to shortlist"}
          className={cn(
            "absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer",
            shortlisted
              ? "bg-burgundy text-ivory border-burgundy"
              : "bg-ivory/85 text-charcoal border-ivory/60 hover:text-burgundy"
          )}
        >
          <Bookmark
            className="h-4 w-4"
            strokeWidth={1.7}
            fill={shortlisted ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Right Details */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/profiles/${profile.id}`}
                  className="font-serif text-2xl font-semibold text-charcoal hover:text-burgundy transition-colors"
                >
                  {profile.name}
                </Link>
                <span className="text-base text-muted tabular-nums">
                  {profile.age} yrs &middot; {formatHeight(profile.heightCm)}
                </span>
                {profile.verified && <VerifiedBadge />}
              </div>
              <p className="mt-0.5 text-xs font-medium text-gold-dark">
                {profile.maritalStatus}
                {profile.showReligion && profile.religion
                  ? ` · ${profile.religion}${profile.community ? ` (${profile.community})` : ""}`
                  : ""}
                {" · "}Managed by {profile.managedBy}
              </p>
            </div>

            <Badge variant="gold" size="sm" className="tabular-nums">
              <Sparkles className="h-3 w-3" strokeWidth={1.7} />
              {compatibility}% Match
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[13px] text-muted">
            <span className="flex items-center gap-1.5 truncate">
              <Briefcase className="h-3.5 w-3.5 text-gold-dark shrink-0" strokeWidth={1.6} />
              <span className="truncate">{profile.profession}</span>
            </span>
            <span className="flex items-center gap-1.5 truncate">
              <GraduationCap className="h-3.5 w-3.5 text-gold-dark shrink-0" strokeWidth={1.6} />
              <span className="truncate">{profile.education}</span>
            </span>
            <span className="flex items-center gap-1.5 truncate">
              <MapPin className="h-3.5 w-3.5 text-gold-dark shrink-0" strokeWidth={1.6} />
              <span className="truncate">{profile.location}</span>
            </span>
          </div>

          <p className="text-sm text-charcoal/80 leading-relaxed line-clamp-2">
            {profile.shortIntro}
          </p>

          <div className="flex flex-wrap gap-1.5">
            <Badge variant="outline">{profile.lifestyle.diet}</Badge>
            {profile.lifestyle.languages.slice(0, 3).map((lang) => (
              <Badge key={lang} variant="default">
                {lang}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-border/80">
          <Link href={`/profiles/${profile.id}`}>
            <Button variant="outline" size="sm">
              View Full Profile
            </Button>
          </Link>
          <Button
            variant={interest ? "secondary" : "primary"}
            size="sm"
            onClick={() => sendInterest(profile.id, { type: "standard" })}
            disabled={Boolean(interest)}
          >
            {interest ? (
              <>
                <Check className="h-3.5 w-3.5 text-success" strokeWidth={2} />
                {interest.status === "accepted" ? "Connected" : "Interest Sent"}
              </>
            ) : (
              <>
                <Heart className="h-3.5 w-3.5" strokeWidth={1.7} />
                Send Interest
              </>
            )}
          </Button>
        </div>
      </div>
    </article>
  );
}
