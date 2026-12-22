import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Profile, UserAccount } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatHeight(cm: number, unit: "ft" | "cm" = "ft"): string {
  if (unit === "cm") return `${cm} cm`;
  const totalInches = Math.round(cm / 2.54);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return `${feet}'${inches}"`;
}

export function formatPrice(amount: number, currency = "$"): string {
  if (amount === 0) return "Free";
  return `${currency}${amount.toLocaleString("en-US")}`;
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  const now = Date.now();
  const diffMs = now - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function calculateCompatibility(
  viewer: UserAccount | null,
  profile: Profile
): number {
  if (!viewer) {
    // Stable pseudo-score based on profile metadata for guests
    const hash = profile.id
      .split("")
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return 78 + (hash % 19);
  }

  let score = 62;
  const prefs = viewer.partnerPreferences;

  if (prefs?.ageRange) {
    const [min, max] = prefs.ageRange;
    if (profile.age >= min && profile.age <= max) score += 10;
  } else {
    score += 6;
  }

  if (prefs?.heightRangeCm) {
    const [minH, maxH] = prefs.heightRangeCm;
    if (profile.heightCm >= minH && profile.heightCm <= maxH) score += 6;
  }

  if (
    prefs?.locations?.length &&
    prefs.locations.some((loc) =>
      profile.location.toLowerCase().includes(loc.toLowerCase())
    )
  ) {
    score += 6;
  }

  if (
    prefs?.religions?.length &&
    profile.religion &&
    prefs.religions.includes(profile.religion)
  ) {
    score += 6;
  }

  if (viewer.lifestyle?.diet && viewer.lifestyle.diet === profile.lifestyle.diet) {
    score += 5;
  }

  if (profile.verified) score += 4;

  return Math.min(98, Math.max(68, score));
}

export interface CompletionItem {
  label: string;
  weight: number;
  completed: boolean;
  tab: string;
}

export function calculateProfileCompletion(user: UserAccount | null): {
  percentage: number;
  items: CompletionItem[];
} {
  if (!user) return { percentage: 0, items: [] };

  const items: CompletionItem[] = [
    {
      label: "Add profile photograph",
      weight: 15,
      completed: Boolean(user.photoUrl),
      tab: "photos",
    },
    {
      label: "Complete basic details & location",
      weight: 15,
      completed: Boolean(user.fullName && user.location && user.heightCm),
      tab: "basic",
    },
    {
      label: "Write a personal About Me bio",
      weight: 15,
      completed: Boolean(user.aboutMe && user.aboutMe.length >= 40),
      tab: "basic",
    },
    {
      label: "Add education & career details",
      weight: 15,
      completed: Boolean(user.education && user.profession),
      tab: "career",
    },
    {
      label: "Share family background",
      weight: 15,
      completed: Boolean(user.family?.familyType && user.family?.hometown),
      tab: "family",
    },
    {
      label: "Set lifestyle preferences",
      weight: 10,
      completed: Boolean(user.lifestyle?.diet && user.lifestyle?.languages?.length),
      tab: "lifestyle",
    },
    {
      label: "Define partner preferences",
      weight: 15,
      completed: Boolean(user.partnerPreferences?.summary),
      tab: "preferences",
    },
  ];

  const total = items.reduce(
    (sum, item) => sum + (item.completed ? item.weight : 0),
    0
  );

  return { percentage: total, items };
}

export function calculateAgeFromDob(dob: string): number {
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}
