import * as React from "react";
import { PageShell } from "@/components/layout/PageShell";
import { SearchExperience } from "@/components/profiles/SearchExperience";
import { ProfileCardSkeleton } from "@/components/ui";

function SearchFallback() {
  return (
    <div className="container-luxury py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, idx) => (
        <ProfileCardSkeleton key={idx} />
      ))}
    </div>
  );
}

export default function SearchPage() {
  return (
    <PageShell>
      <React.Suspense fallback={<SearchFallback />}>
        <SearchExperience />
      </React.Suspense>
    </PageShell>
  );
}
