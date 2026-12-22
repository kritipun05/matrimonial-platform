import { SEED_PROFILES } from "@/data/profiles";
import { FAQ_ITEMS, MEMBERSHIP_PLANS, SUCCESS_STORIES } from "@/data/content";
import type { Profile, ProfileFilters } from "@/lib/types";
import { calculateCompatibility } from "@/lib/utils";
import type { UserAccount } from "@/lib/types";

export const DEFAULT_FILTERS: ProfileFilters = {
  lookingFor: "any",
  minAge: 21,
  maxAge: 42,
  minHeightCm: 150,
  maxHeightCm: 200,
  religion: "Any",
  location: "Any",
  education: "Any",
  profession: "Any",
  maritalStatus: "Any",
  diet: "Any",
  smoking: "Any",
  drinking: "Any",
  verifiedOnly: false,
  query: "",
  sortBy: "recommended",
};

export function filterProfiles(
  profiles: Profile[],
  filters: ProfileFilters,
  viewer: UserAccount | null = null
): Profile[] {
  const filtered = profiles.filter((p) => {
    if (filters.lookingFor !== "any" && p.gender !== filters.lookingFor) {
      return false;
    }
    if (p.age < filters.minAge || p.age > filters.maxAge) return false;
    if (p.heightCm < filters.minHeightCm || p.heightCm > filters.maxHeightCm) {
      return false;
    }
    if (
      filters.religion !== "Any" &&
      (!p.religion || p.religion.toLowerCase() !== filters.religion.toLowerCase())
    ) {
      return false;
    }
    if (
      filters.location !== "Any" &&
      !p.location.toLowerCase().includes(filters.location.toLowerCase())
    ) {
      return false;
    }
    if (
      filters.education !== "Any" &&
      p.education.toLowerCase() !== filters.education.toLowerCase()
    ) {
      return false;
    }
    if (
      filters.profession !== "Any" &&
      p.profession.toLowerCase() !== filters.profession.toLowerCase()
    ) {
      return false;
    }
    if (
      filters.maritalStatus !== "Any" &&
      p.maritalStatus !== filters.maritalStatus
    ) {
      return false;
    }
    if (filters.diet !== "Any" && p.lifestyle.diet !== filters.diet) {
      return false;
    }
    if (filters.smoking !== "Any" && p.lifestyle.smoking !== filters.smoking) {
      return false;
    }
    if (filters.drinking !== "Any" && p.lifestyle.drinking !== filters.drinking) {
      return false;
    }
    if (filters.verifiedOnly && !p.verified) return false;
    if (filters.query.trim()) {
      const q = filters.query.toLowerCase();
      const haystack = [
        p.name,
        p.profession,
        p.location,
        p.education,
        p.religion ?? "",
        p.community ?? "",
        p.shortIntro,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sortBy === "newest") {
      return (
        new Date(b.joinedDate).getTime() - new Date(a.joinedDate).getTime()
      );
    }
    if (filters.sortBy === "compatibility") {
      return (
        calculateCompatibility(viewer, b) - calculateCompatibility(viewer, a)
      );
    }
    // recommended: featured & verified first, then compatibility
    const scoreA =
      (a.featured ? 10 : 0) +
      (a.verified ? 5 : 0) +
      calculateCompatibility(viewer, a);
    const scoreB =
      (b.featured ? 10 : 0) +
      (b.verified ? 5 : 0) +
      calculateCompatibility(viewer, b);
    return scoreB - scoreA;
  });
}

export const profileService = {
  getAll(): Profile[] {
    return SEED_PROFILES;
  },
  getFeatured(limit = 6): Profile[] {
    return SEED_PROFILES.filter((p) => p.featured).slice(0, limit);
  },
  getById(id: string): Profile | undefined {
    return SEED_PROFILES.find((p) => p.id === id);
  },
  getStories() {
    return SUCCESS_STORIES;
  },
  getPlans() {
    return MEMBERSHIP_PLANS;
  },
  getFaqs() {
    return FAQ_ITEMS;
  },
};
