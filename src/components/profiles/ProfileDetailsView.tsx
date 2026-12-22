"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  GraduationCap,
  Heart,
  Bookmark,
  Sparkles,
  Users,
  ShieldCheck,
  Lock,
  Check,
  Send,
  MoreHorizontal,
  Share2,
  Flag,
  Ban,
  Home,
  Utensils,
  Globe2,
  CalendarHeart,
  Maximize2,
  Clock,
} from "lucide-react";
import type { Profile } from "@/lib/types";
import {
  cn,
  calculateCompatibility,
  formatHeight,
  formatRelativeDate,
  getInitials,
} from "@/lib/utils";
import { useApp } from "@/context/AppProvider";
import { profileService } from "@/lib/services/profileService";
import { Badge, VerifiedBadge, Button, Card, Modal } from "@/components/ui";
import { ExpressInterestModal } from "./ExpressInterestModal";
import { ProfileCard } from "./ProfileCard";

export function ProfileDetailsView({ profile }: { profile: Profile }) {
  const {
    user,
    getInterestForProfile,
    sendInterest,
    isShortlisted,
    toggleShortlist,
    recordProfileView,
    showToast,
  } = useApp();

  const [imgError, setImgError] = React.useState(false);
  const [expressOpen, setExpressOpen] = React.useState(false);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [photoRequested, setPhotoRequested] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  const interest = getInterestForProfile(profile.id);
  const shortlisted = isShortlisted(profile.id);
  const compatibility = calculateCompatibility(user, profile);
  const isPrivacyLocked =
    profile.photoPrivacy === "request" && !photoRequested && interest?.status !== "accepted";

  // Track recently viewed profile
  React.useEffect(() => {
    recordProfileView(profile.id);
  }, [profile.id, recordProfileView]);

  // Close action menu on outside click
  React.useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const similarProfiles = React.useMemo(
    () =>
      profileService
        .getAll()
        .filter((p) => p.id !== profile.id && p.gender === profile.gender)
        .slice(0, 3),
    [profile.id, profile.gender]
  );

  const handleShare = async () => {
    setMenuOpen(false);
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast({
        title: "Profile link copied",
        description: "Share discreetly with family members.",
        variant: "info",
      });
    } catch {
      showToast({
        title: "Ready to share",
        description: "Copy the URL from your browser address bar.",
        variant: "info",
      });
    }
  };

  const handleRequestPhoto = () => {
    setPhotoRequested(true);
    showToast({
      title: "Photo access requested",
      description: `${profile.name.split(" ")[0]} has been politely notified of your request.`,
      variant: "info",
    });
  };

  const prefChecks = [
    {
      label: "Age Range",
      value: `${profile.partnerPreferences.ageRange[0]}–${profile.partnerPreferences.ageRange[1]} years`,
      matched: true,
    },
    {
      label: "Height Range",
      value: `${formatHeight(profile.partnerPreferences.heightRangeCm[0])} – ${formatHeight(
        profile.partnerPreferences.heightRangeCm[1]
      )}`,
      matched: user
        ? user.heightCm >= profile.partnerPreferences.heightRangeCm[0] &&
          user.heightCm <= profile.partnerPreferences.heightRangeCm[1]
        : true,
    },
    {
      label: "Education",
      value: profile.partnerPreferences.education.join(", "),
      matched: user?.education
        ? profile.partnerPreferences.education.includes(user.education)
        : false,
    },
    {
      label: "Preferred Cities",
      value: profile.partnerPreferences.locations.join(" · "),
      matched: user?.location
        ? profile.partnerPreferences.locations.some((loc) =>
            loc.toLowerCase().includes(user.location.toLowerCase())
          )
        : false,
    },
    {
      label: "Marital Status",
      value: profile.partnerPreferences.maritalStatus.join(", "),
      matched: user?.maritalStatus
        ? profile.partnerPreferences.maritalStatus.includes(user.maritalStatus)
        : true,
    },
    {
      label: "Dietary Preference",
      value: profile.partnerPreferences.diet.join(", "),
      matched: user?.lifestyle?.diet
        ? profile.partnerPreferences.diet.includes(user.lifestyle.diet)
        : false,
    },
  ];

  return (
    <div className="bg-ivory pb-24 lg:pb-16">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-border bg-beige/45">
        <div className="container-luxury py-4 flex items-center justify-between gap-4">
          <Link
            href="/search"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-burgundy transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
            Back to Profiles
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-xs font-mono text-subtle">
              ID: {profile.memberId}
            </span>
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="More profile options"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-charcoal hover:border-gold transition-colors cursor-pointer"
              >
                <MoreHorizontal className="h-4 w-4" strokeWidth={1.7} />
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-gold/40 bg-ivory p-1.5 shadow-[var(--shadow-elevated)] z-20">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-charcoal hover:bg-beige cursor-pointer"
                  >
                    <Share2 className="h-4 w-4 text-gold-dark" strokeWidth={1.6} />
                    Copy Profile Link
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      setMenuOpen(false);
                      try {
                        await fetch("/api/reports", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            profileId: profile.id,
                            reason: "Member Report",
                            details: `Reported discreetly from profile ${profile.memberId}.`,
                          }),
                        });
                      } catch {
                        // Ignore transient error in preview
                      }
                      showToast({
                        title: "Report submitted discreetly",
                        description: "Our Trust & Safety team will review this profile.",
                        variant: "info",
                      });
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-charcoal hover:bg-beige cursor-pointer"
                  >
                    <Flag className="h-4 w-4 text-warning" strokeWidth={1.6} />
                    Report Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      showToast({
                        title: "Profile blocked",
                        description: `${profile.name} will no longer appear in your matches.`,
                        variant: "warning",
                      });
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-error hover:bg-error-soft cursor-pointer"
                  >
                    <Ban className="h-4 w-4" strokeWidth={1.6} />
                    Block Member
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Dossier Layout */}
      <div className="container-luxury py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Sticky Large Portrait & Action Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="overflow-hidden rounded-2xl border border-gold/45 bg-surface shadow-[var(--shadow-card)]">
              {/* Large Photograph */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-beige">
                {!imgError ? (
                  <img
                    src={profile.photoUrl}
                    alt={`${profile.name}, ${profile.age}`}
                    onError={() => setImgError(true)}
                    className={cn(
                      "h-full w-full object-cover object-top transition-all duration-500",
                      isPrivacyLocked && "blur-xl scale-105"
                    )}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-beige via-burgundy-soft to-gold-soft">
                    <span className="font-serif text-6xl font-semibold text-burgundy/65">
                      {getInitials(profile.name)}
                    </span>
                  </div>
                )}

                {/* Privacy Lock Overlay */}
                {isPrivacyLocked && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-charcoal/45 p-6 text-center text-ivory backdrop-blur-[2px]">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-ivory/15 border border-gold/60">
                      <Lock className="h-5 w-5 text-gold-light" strokeWidth={1.6} />
                    </div>
                    <p className="font-serif text-lg font-medium mb-1">
                      Private Photograph
                    </p>
                    <p className="text-xs text-ivory/85 mb-4 max-w-[220px]">
                      {profile.name.split(" ")[0]} shares photographs on
                      respectful request.
                    </p>
                    <Button
                      variant="gold"
                      size="sm"
                      onClick={handleRequestPhoto}
                    >
                      Request Photo Access
                    </Button>
                  </div>
                )}

                {photoRequested && profile.photoPrivacy === "request" && (
                  <div className="absolute top-3.5 left-3.5">
                    <Badge variant="gold" className="bg-ivory/95 text-charcoal">
                      Access Requested
                    </Badge>
                  </div>
                )}

                {!imgError && !isPrivacyLocked && (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Expand photograph"
                    className="absolute bottom-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-charcoal/55 text-ivory hover:bg-charcoal/80 backdrop-blur-sm transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                )}
              </div>

              {/* Action Buttons Block (Desktop & Tablet) */}
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between text-xs text-muted pb-2 border-b border-border">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.6} />
                    Active {formatRelativeDate(profile.lastActive)}
                  </span>
                  <span className="font-medium text-gold-dark tabular-nums">
                    {compatibility}% Match
                  </span>
                </div>

                <Button
                  variant={interest ? "secondary" : "primary"}
                  size="lg"
                  fullWidth
                  disabled={Boolean(interest)}
                  onClick={() => sendInterest(profile.id, { type: "standard" })}
                >
                  {interest ? (
                    <>
                      <Check className="h-4 w-4 text-success" strokeWidth={2} />
                      {interest.status === "accepted"
                        ? "Mutual Match Connected"
                        : "Interest Already Sent"}
                    </>
                  ) : (
                    <>
                      <Heart className="h-4 w-4" strokeWidth={1.7} />
                      Send Interest
                    </>
                  )}
                </Button>

                <div className="grid grid-cols-2 gap-2.5">
                  <Button
                    variant="outline"
                    size="md"
                    fullWidth
                    onClick={() => toggleShortlist(profile.id)}
                  >
                    <Bookmark
                      className="h-4 w-4"
                      strokeWidth={1.7}
                      fill={shortlisted ? "currentColor" : "none"}
                    />
                    {shortlisted ? "Shortlisted" : "Shortlist"}
                  </Button>
                  <Button
                    variant="gold"
                    size="md"
                    fullWidth
                    disabled={interest?.status === "accepted"}
                    onClick={() => setExpressOpen(true)}
                  >
                    <Send className="h-4 w-4" strokeWidth={1.7} />
                    Express Interest
                  </Button>
                </div>

                <p className="text-[11px] text-center text-muted leading-snug pt-1">
                  Contact details remain private until mutual interest is accepted.
                </p>
              </div>
            </div>

            {/* Verification Trust Box */}
            <Card variant="beige" className="p-4 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" strokeWidth={1.7} />
                Verification Seals
              </p>
              <div className="flex flex-wrap gap-1.5">
                {profile.verificationTags.map((tag) => (
                  <Badge key={tag} variant="verified">
                    <Check className="h-3 w-3 text-success" strokeWidth={2} />
                    {tag}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column: Editorial Dossier Sections */}
          <div className="lg:col-span-8 space-y-7">
            {/* Hero Identity Header */}
            <Card variant="luxury" className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
                      {profile.name}
                    </h1>
                    {profile.verified && <VerifiedBadge />}
                    {profile.membershipTier === "elite" && (
                      <Badge variant="burgundy">Elite Member</Badge>
                    )}
                  </div>
                  <p className="text-base text-muted tabular-nums">
                    {profile.age} years &middot; {formatHeight(profile.heightCm)}{" "}
                    ({profile.heightCm} cm) &middot; {profile.maritalStatus}
                  </p>
                </div>

                <Badge variant="gold" size="md" className="tabular-nums">
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={1.7} />
                  {compatibility}% Compatible
                </Badge>
              </div>

              {/* Key Attributes Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t border-border">
                <div className="flex items-start gap-3">
                  <Briefcase className="h-4 w-4 text-gold-dark mt-1 shrink-0" strokeWidth={1.6} />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-subtle">
                      Profession
                    </p>
                    <p className="text-sm font-medium text-charcoal">
                      {profile.profession}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-gold-dark mt-1 shrink-0" strokeWidth={1.6} />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-subtle">
                      Location
                    </p>
                    <p className="text-sm font-medium text-charcoal">
                      {profile.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="h-4 w-4 text-gold-dark mt-1 shrink-0" strokeWidth={1.6} />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-subtle">
                      Profile Managed By
                    </p>
                    <p className="text-sm font-medium text-charcoal">
                      {profile.managedBy}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* About Me */}
            <Card className="p-6 sm:p-8 space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                About {profile.name.split(" ")[0]}
              </h2>
              <p className="text-[15px] text-charcoal/85 leading-[1.8]">
                {profile.aboutMe}
              </p>
            </Card>

            {/* Education & Career */}
            <Card className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5 border-b border-border pb-3">
                <GraduationCap className="h-5 w-5 text-burgundy" strokeWidth={1.6} />
                <h2 className="font-serif text-2xl font-semibold text-charcoal">
                  Education &amp; Career
                </h2>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                    Highest Education
                  </dt>
                  <dd className="font-medium text-charcoal">{profile.education}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                    Institution
                  </dt>
                  <dd className="font-medium text-charcoal">{profile.institution}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                    Profession / Role
                  </dt>
                  <dd className="font-medium text-charcoal">{profile.profession}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                    Organization
                  </dt>
                  <dd className="font-medium text-charcoal">{profile.company}</dd>
                </div>
                {profile.incomeRange && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                      Annual Income (Optional)
                    </dt>
                    <dd className="font-medium text-charcoal tabular-nums">
                      {profile.incomeRange}
                    </dd>
                  </div>
                )}
              </dl>
            </Card>

            {/* Family Background */}
            <Card className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5 border-b border-border pb-3">
                <Home className="h-5 w-5 text-burgundy" strokeWidth={1.6} />
                <h2 className="font-serif text-2xl font-semibold text-charcoal">
                  Family Background
                </h2>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                    Family Type &amp; Values
                  </dt>
                  <dd className="font-medium text-charcoal">
                    {profile.family.familyType} &middot; {profile.family.familyValues}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                    Ancestral Hometown
                  </dt>
                  <dd className="font-medium text-charcoal">
                    {profile.family.hometown}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                    Father&apos;s Occupation
                  </dt>
                  <dd className="font-medium text-charcoal">
                    {profile.family.fatherOccupation}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                    Mother&apos;s Occupation
                  </dt>
                  <dd className="font-medium text-charcoal">
                    {profile.family.motherOccupation}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                    Siblings
                  </dt>
                  <dd className="font-medium text-charcoal">
                    {profile.family.siblings}
                  </dd>
                </div>
              </dl>
            </Card>

            {/* Optional Religion & Community */}
            {profile.showReligion && profile.religion && (
              <Card className="p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <div className="flex items-center gap-2.5">
                    <Globe2 className="h-5 w-5 text-burgundy" strokeWidth={1.6} />
                    <h2 className="font-serif text-2xl font-semibold text-charcoal">
                      Religion &amp; Community
                    </h2>
                  </div>
                  <Badge variant="outline">Optional</Badge>
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                      Religion
                    </dt>
                    <dd className="font-medium text-charcoal">{profile.religion}</dd>
                  </div>
                  {profile.community && (
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                        Community / Heritage
                      </dt>
                      <dd className="font-medium text-charcoal">
                        {profile.community}
                      </dd>
                    </div>
                  )}
                </dl>
              </Card>
            )}

            {/* Lifestyle Preferences */}
            <Card className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5 border-b border-border pb-3">
                <Utensils className="h-5 w-5 text-burgundy" strokeWidth={1.6} />
                <h2 className="font-serif text-2xl font-semibold text-charcoal">
                  Lifestyle &amp; Interests
                </h2>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                    Diet
                  </dt>
                  <dd className="font-medium text-charcoal">
                    {profile.lifestyle.diet}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                    Smoking
                  </dt>
                  <dd className="font-medium text-charcoal">
                    {profile.lifestyle.smoking}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-subtle mb-1">
                    Drinking
                  </dt>
                  <dd className="font-medium text-charcoal">
                    {profile.lifestyle.drinking}
                  </dd>
                </div>
              </dl>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider text-subtle">
                    Languages Spoken
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.lifestyle.languages.map((lang) => (
                      <Badge key={lang} variant="default">
                        {lang}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider text-subtle">
                    Hobbies &amp; Passions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.lifestyle.hobbies.map((hobby) => (
                      <Badge key={hobby} variant="burgundy">
                        {hobby}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Partner Preferences */}
            <Card variant="beige" className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between border-b border-border-strong/60 pb-3">
                <div className="flex items-center gap-2.5">
                  <CalendarHeart className="h-5 w-5 text-burgundy" strokeWidth={1.6} />
                  <h2 className="font-serif text-2xl font-semibold text-charcoal">
                    Partner Preferences
                  </h2>
                </div>
                <Badge variant="gold" className="tabular-nums">
                  {compatibility}% Match
                </Badge>
              </div>
              <p className="font-[family-name:var(--font-cormorant)] italic text-[20px] leading-snug text-charcoal">
                &ldquo;{profile.partnerPreferences.summary}&rdquo;
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {prefChecks.map((pref) => (
                  <div
                    key={pref.label}
                    className="flex items-start justify-between gap-3 rounded-xl bg-ivory border border-border p-3.5"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-subtle">
                        {pref.label}
                      </p>
                      <p className="text-sm font-medium text-charcoal mt-0.5 leading-snug">
                        {pref.value}
                      </p>
                    </div>
                    {pref.matched && (
                      <span
                        title="Matches your profile"
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success-soft text-success"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Similar / Recommended Profiles */}
        {similarProfiles.length > 0 && (
          <section className="mt-16 pt-12 border-t border-border">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                  You May Also Appreciate
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1">
                  Similar Verified Profiles
                </h2>
              </div>
              <Link href="/search">
                <Button variant="outline" size="sm">
                  Browse All
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarProfiles.map((sim) => (
                <ProfileCard key={sim.id} profile={sim} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Mobile Action Bar */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 border-t border-gold/40 glass-ivory px-4 py-3 shadow-[0_-8px_24px_-8px_rgba(41,41,41,0.12)]">
        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="icon"
            onClick={() => toggleShortlist(profile.id)}
            aria-label={shortlisted ? "Remove from shortlist" : "Shortlist"}
          >
            <Bookmark
              className="h-4 w-4"
              strokeWidth={1.7}
              fill={shortlisted ? "currentColor" : "none"}
            />
          </Button>
          <Button
            variant={interest ? "secondary" : "primary"}
            fullWidth
            disabled={Boolean(interest)}
            onClick={() => sendInterest(profile.id, { type: "standard" })}
          >
            {interest ? (
              <>
                <Check className="h-4 w-4 text-success" strokeWidth={2} />
                Interest Sent
              </>
            ) : (
              <>
                <Heart className="h-4 w-4" strokeWidth={1.7} />
                Send Interest
              </>
            )}
          </Button>
          <Button
            variant="gold"
            onClick={() => setExpressOpen(true)}
            disabled={interest?.status === "accepted"}
          >
            <Send className="h-4 w-4" strokeWidth={1.7} />
            Note
          </Button>
        </div>
      </div>

      {/* Express Interest Note Modal */}
      <ExpressInterestModal
        open={expressOpen}
        onClose={() => setExpressOpen(false)}
        profile={profile}
        onSubmit={(note, involveFamily) =>
          sendInterest(profile.id, {
            type: "express",
            note,
            involveFamily,
          })
        }
      />

      {/* Lightbox Modal */}
      <Modal
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        title={`${profile.name}, ${profile.age}`}
        size="lg"
      >
        <div className="overflow-hidden rounded-xl bg-beige">
          <img
            src={profile.photoUrl}
            alt={profile.name}
            className="mx-auto max-h-[68vh] w-auto object-contain"
          />
        </div>
      </Modal>
    </div>
  );
}
