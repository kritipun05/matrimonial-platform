"use client";

import * as React from "react";
import Link from "next/link";
import {
  MapPin,
  Briefcase,
  GraduationCap,
  Heart,
  Bookmark,
  Lock,
  Check,
} from "lucide-react";
import type { Profile } from "@/lib/types";
import { cn, formatHeight, getInitials } from "@/lib/utils";
import { useApp } from "@/context/AppProvider";
import { Badge, VerifiedBadge, Button } from "@/components/ui";

export function ProfileCard({
  profile,
  className,
}: {
  profile: Profile;
  className?: string;
}) {
  const {
    getInterestForProfile,
    sendInterest,
    isShortlisted,
    toggleShortlist,
  } = useApp();

  const [imgError, setImgError] = React.useState(false);
  const interest = getInterestForProfile(profile.id);
  const shortlisted = isShortlisted(profile.id);
  const isPrivacyLocked =
    profile.photoPrivacy === "request" || profile.photoPrivacy === "matches";

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl bg-surface border border-border shadow-[var(--shadow-soft)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)] hover:border-gold/60",
        className
      )}
    >
      {/* Portrait Container */}
      <div className="relative aspect-[4/4.35] w-full overflow-hidden bg-beige">
        {!imgError ? (
          <img
            src={profile.photoUrl}
            alt={`${profile.name}, ${profile.age}`}
            onError={() => setImgError(true)}
            className={cn(
              "h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]",
              profile.photoPrivacy === "request" && "blur-md scale-105"
            )}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-beige via-burgundy-soft to-gold-soft">
            <span className="font-serif text-4xl font-semibold text-burgundy/70">
              {getInitials(profile.name)}
            </span>
          </div>
        )}

        {/* Subtle bottom gradient for polish */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-charcoal/55 via-charcoal/15 to-transparent"
        />

        {/* Top Left Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
          {profile.verified && (
            <VerifiedBadge className="bg-ivory/95 backdrop-blur-sm shadow-sm border-gold/70" />
          )}
          {profile.membershipTier === "elite" && (
            <Badge
              variant="gold"
              className="bg-burgundy/90 text-gold-light border-gold/50 backdrop-blur-sm"
            >
              Elite
            </Badge>
          )}
        </div>

        {/* Top Right Shortlist Button */}
        <button
          type="button"
          onClick={() => toggleShortlist(profile.id)}
          aria-label={shortlisted ? "Remove from shortlist" : "Add to shortlist"}
          aria-pressed={shortlisted}
          className={cn(
            "absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md border transition-all duration-200 cursor-pointer",
            shortlisted
              ? "bg-burgundy text-ivory border-burgundy shadow-sm"
              : "bg-ivory/85 text-charcoal border-ivory/60 hover:bg-ivory hover:text-burgundy"
          )}
        >
          <Bookmark
            className="h-4 w-4"
            strokeWidth={1.7}
            fill={shortlisted ? "currentColor" : "none"}
          />
        </button>

        {/* Bottom Overlay Height / Privacy Indicator */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-ivory">
          <span className="font-medium tracking-wide drop-shadow-sm tabular-nums">
            {formatHeight(profile.heightCm)} &middot; {profile.managedBy === "Self" ? "Self-Managed" : `By ${profile.managedBy}`}
          </span>
          {isPrivacyLocked && (
            <span className="inline-flex items-center gap-1 rounded-full bg-charcoal/55 px-2 py-0.5 text-[11px] backdrop-blur-sm">
              <Lock className="h-3 w-3 text-gold-light" strokeWidth={1.6} />
              {profile.photoPrivacy === "request" ? "Private" : "Matches"}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <Link
              href={`/profiles/${profile.id}`}
              className="font-serif text-[21px] font-semibold text-charcoal hover:text-burgundy transition-colors truncate"
            >
              {profile.name}
              <span className="font-sans text-[15px] font-normal text-muted ml-1.5 tabular-nums">
                {profile.age}
              </span>
            </Link>
          </div>
          {profile.showReligion && profile.religion && (
            <p className="mt-0.5 text-xs font-medium text-gold-dark tracking-wide">
              {profile.religion}
              {profile.community ? ` · ${profile.community}` : ""}
            </p>
          )}
        </div>

        {/* Metadata List */}
        <ul className="space-y-1.5 text-[13px] text-muted mb-3.5">
          <li className="flex items-center gap-2 truncate">
            <Briefcase className="h-3.5 w-3.5 text-gold-dark shrink-0" strokeWidth={1.6} />
            <span className="truncate">{profile.profession}</span>
          </li>
          <li className="flex items-center gap-2 truncate">
            <GraduationCap className="h-3.5 w-3.5 text-gold-dark shrink-0" strokeWidth={1.6} />
            <span className="truncate">{profile.education}</span>
          </li>
          <li className="flex items-center gap-2 truncate">
            <MapPin className="h-3.5 w-3.5 text-gold-dark shrink-0" strokeWidth={1.6} />
            <span className="truncate">{profile.location}</span>
          </li>
        </ul>

        <p className="text-[13.5px] text-charcoal/80 leading-relaxed line-clamp-2 mb-5">
          {profile.shortIntro}
        </p>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-3 border-t border-border/80">
          <Link href={`/profiles/${profile.id}`} className="block">
            <Button variant="outline" size="sm" fullWidth className="h-10">
              View Profile
            </Button>
          </Link>
          <Button
            variant={interest ? "secondary" : "primary"}
            size="sm"
            fullWidth
            className="h-10"
            onClick={() => sendInterest(profile.id, { type: "standard" })}
            disabled={Boolean(interest)}
          >
            {interest ? (
              <>
                <Check className="h-3.5 w-3.5 text-success" strokeWidth={2} />
                {interest.status === "accepted"
                  ? "Connected"
                  : interest.direction === "received"
                  ? "Responded"
                  : "Interest Sent"}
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
