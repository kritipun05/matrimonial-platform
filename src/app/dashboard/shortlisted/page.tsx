"use client";

import Link from "next/link";
import { Bookmark } from "lucide-react";
import { useApp } from "@/context/AppProvider";
import { profileService } from "@/lib/services/profileService";
import { ProfileCard } from "@/components/profiles/ProfileCard";
import { Button, Card, EmptyState } from "@/components/ui";

export default function ShortlistedPage() {
  const { shortlistedIds } = useApp();
  const profiles = shortlistedIds
    .map((id) => profileService.getById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="space-y-6">
      <Card variant="luxury" className="p-6 space-y-1">
        <h1 className="font-serif text-3xl font-semibold text-charcoal">
          Shortlisted Profiles
        </h1>
        <p className="text-sm text-muted">
          Saved privately for you and your family to revisit calmly—members are
          never notified when shortlisted.
        </p>
      </Card>

      {profiles.length === 0 ? (
        <EmptyState
          icon={<Bookmark className="h-6 w-6" strokeWidth={1.5} />}
          title="Your shortlist is empty"
          description="Tap the bookmark icon on any profile card while browsing to save matches privately here."
          action={
            <Link href="/search">
              <Button variant="primary">Explore Verified Profiles</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {profiles.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} />
          ))}
        </div>
      )}
    </div>
  );
}
