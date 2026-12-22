import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_FILTERS,
  filterProfiles,
  profileService,
} from "@/lib/services/profileService";
import type { ProfileFilters } from "@/lib/types";
import { calculateCompatibility } from "@/lib/utils";

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const lookingForParam = sp.get("lookingFor");
  const sortParam = sp.get("sortBy");

  const filters: ProfileFilters = {
    lookingFor:
      lookingForParam === "bride" || lookingForParam === "groom"
        ? lookingForParam
        : "any",
    minAge: Number(sp.get("minAge")) || DEFAULT_FILTERS.minAge,
    maxAge: Number(sp.get("maxAge")) || DEFAULT_FILTERS.maxAge,
    minHeightCm: Number(sp.get("minHeightCm")) || DEFAULT_FILTERS.minHeightCm,
    maxHeightCm: Number(sp.get("maxHeightCm")) || DEFAULT_FILTERS.maxHeightCm,
    religion: sp.get("religion") || "Any",
    location: sp.get("location") || "Any",
    education: sp.get("education") || "Any",
    profession: sp.get("profession") || "Any",
    maritalStatus: sp.get("maritalStatus") || "Any",
    diet: sp.get("diet") || "Any",
    smoking: sp.get("smoking") || "Any",
    drinking: sp.get("drinking") || "Any",
    verifiedOnly: sp.get("verified") === "1",
    query: sp.get("q") || "",
    sortBy:
      sortParam === "newest" || sortParam === "compatibility"
        ? sortParam
        : "recommended",
  };

  const page = Math.max(1, Number(sp.get("page")) || 1);
  const pageSize = Math.min(50, Math.max(1, Number(sp.get("pageSize")) || 12));

  const allMatches = filterProfiles(profileService.getAll(), filters);
  const start = (page - 1) * pageSize;
  const items = allMatches.slice(start, start + pageSize).map((p) => ({
    ...p,
    // Ensure server never leaks hidden religion fields
    religion: p.showReligion ? p.religion : undefined,
    community: p.showReligion ? p.community : undefined,
    compatibilityScore: calculateCompatibility(null, p),
  }));

  return NextResponse.json({
    items,
    total: allMatches.length,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(allMatches.length / pageSize)),
  });
}
