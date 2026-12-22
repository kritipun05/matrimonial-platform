"use client";

import * as React from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
  RotateCcw,
} from "lucide-react";
import {
  DEFAULT_FILTERS,
  filterProfiles,
  profileService,
} from "@/lib/services/profileService";
import type { ProfileFilters } from "@/lib/types";
import { cn, formatHeight } from "@/lib/utils";
import { useApp } from "@/context/AppProvider";
import {
  Button,
  Drawer,
  EmptyState,
  ProfileCardSkeleton,
  Select,
} from "@/components/ui";
import { FilterControls } from "./FilterControls";
import { ProfileCard } from "./ProfileCard";
import { ProfileListCard } from "./ProfileListCard";

const PAGE_SIZE = 6;

function parseFiltersFromParams(params: URLSearchParams): ProfileFilters {
  const lookingForParam = params.get("lookingFor");
  const sortParam = params.get("sortBy");

  return {
    lookingFor:
      lookingForParam === "bride" || lookingForParam === "groom"
        ? lookingForParam
        : "any",
    minAge: Number(params.get("minAge")) || DEFAULT_FILTERS.minAge,
    maxAge: Number(params.get("maxAge")) || DEFAULT_FILTERS.maxAge,
    minHeightCm: Number(params.get("minHeightCm")) || DEFAULT_FILTERS.minHeightCm,
    maxHeightCm: Number(params.get("maxHeightCm")) || DEFAULT_FILTERS.maxHeightCm,
    religion: params.get("religion") || "Any",
    location: params.get("location") || "Any",
    education: params.get("education") || "Any",
    profession: params.get("profession") || "Any",
    maritalStatus: params.get("maritalStatus") || "Any",
    diet: params.get("diet") || "Any",
    smoking: params.get("smoking") || "Any",
    drinking: params.get("drinking") || "Any",
    verifiedOnly: params.get("verified") === "1",
    query: params.get("q") || "",
    sortBy:
      sortParam === "newest" || sortParam === "compatibility"
        ? sortParam
        : "recommended",
  };
}

function serializeFilters(filters: ProfileFilters): string {
  const p = new URLSearchParams();
  if (filters.lookingFor !== "any") p.set("lookingFor", filters.lookingFor);
  if (filters.minAge !== DEFAULT_FILTERS.minAge) p.set("minAge", String(filters.minAge));
  if (filters.maxAge !== DEFAULT_FILTERS.maxAge) p.set("maxAge", String(filters.maxAge));
  if (filters.minHeightCm !== DEFAULT_FILTERS.minHeightCm)
    p.set("minHeightCm", String(filters.minHeightCm));
  if (filters.maxHeightCm !== DEFAULT_FILTERS.maxHeightCm)
    p.set("maxHeightCm", String(filters.maxHeightCm));
  if (filters.religion !== "Any") p.set("religion", filters.religion);
  if (filters.location !== "Any") p.set("location", filters.location);
  if (filters.education !== "Any") p.set("education", filters.education);
  if (filters.profession !== "Any") p.set("profession", filters.profession);
  if (filters.maritalStatus !== "Any") p.set("maritalStatus", filters.maritalStatus);
  if (filters.diet !== "Any") p.set("diet", filters.diet);
  if (filters.smoking !== "Any") p.set("smoking", filters.smoking);
  if (filters.drinking !== "Any") p.set("drinking", filters.drinking);
  if (filters.verifiedOnly) p.set("verified", "1");
  if (filters.query.trim()) p.set("q", filters.query.trim());
  if (filters.sortBy !== "recommended") p.set("sortBy", filters.sortBy);
  return p.toString();
}

export function SearchExperience() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { user } = useApp();

  const [filters, setFilters] = React.useState<ProfileFilters>(() =>
    parseFiltersFromParams(new URLSearchParams(searchParams.toString()))
  );
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);

  // Sync when URL query changes externally (e.g. nav/back button)
  const paramsKey = searchParams.toString();
  React.useEffect(() => {
    setFilters(parseFiltersFromParams(new URLSearchParams(paramsKey)));
  }, [paramsKey]);

  const applyFilters = React.useCallback(
    (next: ProfileFilters) => {
      setFilters(next);
      setVisibleCount(PAGE_SIZE);
      setLoading(true);
      const qs = serializeFilters(next);
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      window.setTimeout(() => setLoading(false), 240);
    },
    [pathname, router]
  );

  const handlePatch = React.useCallback(
    (patch: Partial<ProfileFilters>) => {
      applyFilters({ ...filters, ...patch });
    },
    [applyFilters, filters]
  );

  const handleReset = React.useCallback(() => {
    applyFilters(DEFAULT_FILTERS);
  }, [applyFilters]);

  const allProfiles = React.useMemo(() => profileService.getAll(), []);
  const results = React.useMemo(
    () => filterProfiles(allProfiles, filters, user),
    [allProfiles, filters, user]
  );

  const visibleResults = results.slice(0, visibleCount);

  // Build removable active filter chips
  const chips: { key: string; label: string; clear: () => void }[] = [];
  if (filters.lookingFor !== "any") {
    chips.push({
      key: "lookingFor",
      label: filters.lookingFor === "bride" ? "Bride" : "Groom",
      clear: () => handlePatch({ lookingFor: "any" }),
    });
  }
  if (
    filters.minAge !== DEFAULT_FILTERS.minAge ||
    filters.maxAge !== DEFAULT_FILTERS.maxAge
  ) {
    chips.push({
      key: "age",
      label: `Age ${filters.minAge}–${filters.maxAge}`,
      clear: () =>
        handlePatch({
          minAge: DEFAULT_FILTERS.minAge,
          maxAge: DEFAULT_FILTERS.maxAge,
        }),
    });
  }
  if (
    filters.minHeightCm !== DEFAULT_FILTERS.minHeightCm ||
    filters.maxHeightCm !== DEFAULT_FILTERS.maxHeightCm
  ) {
    chips.push({
      key: "height",
      label: `${formatHeight(filters.minHeightCm)}–${formatHeight(filters.maxHeightCm)}`,
      clear: () =>
        handlePatch({
          minHeightCm: DEFAULT_FILTERS.minHeightCm,
          maxHeightCm: DEFAULT_FILTERS.maxHeightCm,
        }),
    });
  }
  if (filters.religion !== "Any") {
    chips.push({
      key: "religion",
      label: filters.religion,
      clear: () => handlePatch({ religion: "Any" }),
    });
  }
  if (filters.location !== "Any") {
    chips.push({
      key: "location",
      label: filters.location,
      clear: () => handlePatch({ location: "Any" }),
    });
  }
  if (filters.education !== "Any") {
    chips.push({
      key: "education",
      label: filters.education,
      clear: () => handlePatch({ education: "Any" }),
    });
  }
  if (filters.profession !== "Any") {
    chips.push({
      key: "profession",
      label: filters.profession,
      clear: () => handlePatch({ profession: "Any" }),
    });
  }
  if (filters.maritalStatus !== "Any") {
    chips.push({
      key: "maritalStatus",
      label: filters.maritalStatus,
      clear: () => handlePatch({ maritalStatus: "Any" }),
    });
  }
  if (filters.diet !== "Any") {
    chips.push({
      key: "diet",
      label: `Diet: ${filters.diet}`,
      clear: () => handlePatch({ diet: "Any" }),
    });
  }
  if (filters.smoking !== "Any") {
    chips.push({
      key: "smoking",
      label: `Smoking: ${filters.smoking}`,
      clear: () => handlePatch({ smoking: "Any" }),
    });
  }
  if (filters.drinking !== "Any") {
    chips.push({
      key: "drinking",
      label: `Drinking: ${filters.drinking}`,
      clear: () => handlePatch({ drinking: "Any" }),
    });
  }
  if (filters.verifiedOnly) {
    chips.push({
      key: "verified",
      label: "Verified Only",
      clear: () => handlePatch({ verifiedOnly: false }),
    });
  }
  if (filters.query.trim()) {
    chips.push({
      key: "query",
      label: `"${filters.query.trim()}"`,
      clear: () => handlePatch({ query: "" }),
    });
  }

  return (
    <div className="bg-ivory min-h-[80vh]">
      {/* Editorial Top Header */}
      <section className="border-b border-border bg-beige/55 py-10 md:py-12">
        <div className="container-luxury flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Browse Curated Profiles
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
              Discover Your{" "}
              <span className="italic font-medium text-burgundy">
                Compatible Match
              </span>
            </h1>
            <p className="text-sm sm:text-[15px] text-muted">
              Thoughtfully filter by values, education, location, family
              background, and lifestyle preferences.
            </p>
          </div>

          {/* Search Keyword Bar */}
          <div className="relative w-full md:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted"
              strokeWidth={1.6}
            />
            <input
              type="search"
              value={filters.query}
              onChange={(e) => handlePatch({ query: e.target.value })}
              placeholder="Search name, city, profession…"
              aria-label="Search profiles by keyword"
              className="h-11 w-full rounded-xl border border-border-strong bg-surface pl-10 pr-4 text-sm text-charcoal placeholder:text-subtle focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/12 shadow-[var(--shadow-soft)]"
            />
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="container-luxury py-8 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sticky Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24 rounded-2xl bg-surface border border-border p-5 shadow-[var(--shadow-soft)]">
            <FilterControls
              filters={filters}
              onChange={handlePatch}
              onReset={handleReset}
              activeCount={chips.length}
            />
          </aside>

          {/* Results Column */}
          <div className="lg:col-span-9 space-y-5">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface border border-border px-4 py-3 shadow-[var(--shadow-soft)]">
              <div className="flex items-center gap-3">
                {/* Mobile Filter Trigger */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDrawerOpen(true)}
                  className="lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" strokeWidth={1.6} />
                  Filters
                  {chips.length > 0 && (
                    <span className="ml-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-burgundy text-[11px] font-semibold text-ivory tabular-nums">
                      {chips.length}
                    </span>
                  )}
                </Button>

                <p className="text-sm text-muted tabular-nums">
                  Showing{" "}
                  <strong className="font-semibold text-charcoal">
                    {results.length}
                  </strong>{" "}
                  verified {results.length === 1 ? "profile" : "profiles"}
                </p>
              </div>

              <div className="flex items-center gap-2.5 ml-auto">
                <div className="w-44">
                  <Select
                    aria-label="Sort profiles"
                    value={filters.sortBy}
                    onChange={(e) =>
                      handlePatch({
                        sortBy: e.target.value as ProfileFilters["sortBy"],
                      })
                    }
                    options={[
                      { label: "Recommended", value: "recommended" },
                      { label: "Highest Match", value: "compatibility" },
                      { label: "Recently Joined", value: "newest" },
                    ]}
                    className="h-9 text-xs"
                  />
                </div>

                {/* Grid / List View Switch */}
                <div
                  className="hidden sm:inline-flex items-center rounded-xl border border-border bg-beige/55 p-0.5"
                  role="group"
                  aria-label="Result view layout"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    aria-label="Grid view"
                    aria-pressed={viewMode === "grid"}
                    className={cn(
                      "rounded-lg p-1.5 transition-colors cursor-pointer",
                      viewMode === "grid"
                        ? "bg-surface text-burgundy shadow-sm"
                        : "text-muted hover:text-charcoal"
                    )}
                  >
                    <LayoutGrid className="h-4 w-4" strokeWidth={1.7} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    aria-label="List view"
                    aria-pressed={viewMode === "list"}
                    className={cn(
                      "rounded-lg p-1.5 transition-colors cursor-pointer",
                      viewMode === "list"
                        ? "bg-surface text-burgundy shadow-sm"
                        : "text-muted hover:text-charcoal"
                    )}
                  >
                    <List className="h-4 w-4" strokeWidth={1.7} />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filter Chips */}
            {chips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {chips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.clear}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-gold-soft px-3 py-1 text-xs font-medium text-charcoal hover:bg-burgundy-soft hover:border-burgundy/35 hover:text-burgundy transition-colors cursor-pointer"
                  >
                    <span>{chip.label}</span>
                    <X className="h-3 w-3" strokeWidth={2} />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-burgundy underline underline-offset-4 hover:text-burgundy-dark cursor-pointer"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Results Area */}
            {loading ? (
              <div
                className={cn(
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                    : "space-y-5"
                )}
              >
                {Array.from({ length: 6 }).map((_, i) => (
                  <ProfileCardSkeleton key={i} />
                ))}
              </div>
            ) : results.length === 0 ? (
              <EmptyState
                title="No profiles match all selected filters"
                description="Try widening your age or height range, selecting 'Any' for religion or location, or resetting filters to explore all curated introductions."
                action={
                  <>
                    <Button variant="primary" onClick={handleReset}>
                      <RotateCcw className="h-4 w-4" strokeWidth={1.6} />
                      Reset All Filters
                    </Button>
                    {filters.location !== "Any" && (
                      <Button
                        variant="outline"
                        onClick={() => handlePatch({ location: "Any" })}
                      >
                        Search Any Location
                      </Button>
                    )}
                  </>
                }
              />
            ) : (
              <>
                <div
                  className={cn(
                    viewMode === "grid"
                      ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                      : "space-y-5"
                  )}
                >
                  {visibleResults.map((profile) =>
                    viewMode === "grid" ? (
                      <ProfileCard key={profile.id} profile={profile} />
                    ) : (
                      <ProfileListCard key={profile.id} profile={profile} />
                    )
                  )}
                </div>

                {/* Pagination / Load More */}
                {results.length > visibleCount && (
                  <div className="pt-6 text-center space-y-2">
                    <p className="text-xs text-muted tabular-nums">
                      Showing {visibleResults.length} of {results.length} matches
                    </p>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    >
                      Load More Profiles
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Filter Profiles"
        side="right"
      >
        <div className="space-y-6">
          <FilterControls
            filters={filters}
            onChange={handlePatch}
            onReset={handleReset}
            activeCount={chips.length}
          />
          <div className="sticky bottom-0 bg-ivory pt-3 border-t border-border">
            <Button
              variant="primary"
              fullWidth
              onClick={() => setDrawerOpen(false)}
            >
              View {results.length}{" "}
              {results.length === 1 ? "Profile" : "Profiles"}
            </Button>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
