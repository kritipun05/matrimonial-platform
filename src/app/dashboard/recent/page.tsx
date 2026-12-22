"use client";

import Link from "next/link";
import { Clock, Trash2 } from "lucide-react";
import { useApp } from "@/context/AppProvider";
import { profileService } from "@/lib/services/profileService";
import { ProfileCard } from "@/components/profiles/ProfileCard";
import { Button, Card, EmptyState } from "@/components/ui";

export default function RecentlyViewedPage() {
  const { recentlyViewedIds, clearRecentlyViewed } = useApp();
  const profiles = recentlyViewedIds
    .map((id) => profileService.getById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="space-y-6">
      <Card variant="luxury" className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-serif text-3xl font-semibold text-charcoal">
            Recently Viewed Profiles
          </h1>
          <p className="text-sm text-muted">
            Quickly revisit profiles you have explored recently.
          </p>
        </div>
        {profiles.length > 0 && (
          <Button variant="outline" size="sm" onClick={clearRecentlyViewed}>
            <Trash2 className="h-4 w-4" strokeWidth={1.6} />
            Clear History
          </Button>
        )}
      </Card>

      {profiles.length === 0 ? (
        <EmptyState
          icon={<Clock className="h-6 w-6" strokeWidth={1.5} />}
          title="No recently viewed profiles"
          description="Profiles you open will appear here automatically so you can review them with family later."
          action={
            <Link href="/search">
              <Button variant="primary">Browse Profiles</Button>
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
