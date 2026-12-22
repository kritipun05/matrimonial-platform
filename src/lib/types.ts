export type Gender = "bride" | "groom";
export type MembershipTier = "free" | "premium" | "elite";
export type PhotoPrivacy = "all" | "matches" | "request";
export type InterestStatus = "pending" | "accepted" | "declined";
export type MaritalStatus =
  | "Never Married"
  | "Divorced"
  | "Widowed"
  | "Awaiting Divorce";

export interface FamilyBackground {
  familyType: "Nuclear" | "Joint" | "Extended";
  familyValues: "Traditional" | "Moderate" | "Progressive";
  fatherOccupation: string;
  motherOccupation: string;
  siblings: string;
  hometown: string;
}

export interface LifestylePreferences {
  diet: "Vegetarian" | "Non-Vegetarian" | "Vegan" | "Pescatarian" | "Eggetarian";
  smoking: "Never" | "Occasionally / Socially" | "Regularly";
  drinking: "Never" | "Occasionally / Socially" | "Regularly";
  languages: string[];
  hobbies: string[];
}

export interface PartnerPreferences {
  ageRange: [number, number];
  heightRangeCm: [number, number];
  education: string[];
  locations: string[];
  religions: string[];
  maritalStatus: MaritalStatus[];
  diet: string[];
  summary: string;
}

export interface Profile {
  id: string;
  memberId: string;
  name: string;
  gender: Gender;
  age: number;
  dateOfBirth: string;
  heightCm: number;
  location: string;
  country: string;
  religion?: string;
  community?: string;
  showReligion: boolean;
  maritalStatus: MaritalStatus;
  profession: string;
  company: string;
  education: string;
  institution: string;
  incomeRange?: string;
  shortIntro: string;
  aboutMe: string;
  photoUrl: string;
  gallery: string[];
  photoPrivacy: PhotoPrivacy;
  verified: boolean;
  verificationTags: ("ID Verified" | "Phone Verified" | "Income Verified" | "Family Verified")[];
  membershipTier: MembershipTier;
  managedBy: "Self" | "Parents" | "Sibling" | "Family";
  lastActive: string;
  joinedDate: string;
  featured?: boolean;
  family: FamilyBackground;
  lifestyle: LifestylePreferences;
  partnerPreferences: PartnerPreferences;
}

export interface UserAccount {
  id: string;
  role: Gender;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: Gender;
  membershipTier: MembershipTier;
  verified: boolean;
  photoUrl: string;
  location: string;
  heightCm: number;
  maritalStatus: MaritalStatus;
  education: string;
  institution: string;
  profession: string;
  company: string;
  religion: string;
  community: string;
  showReligion: boolean;
  aboutMe: string;
  family: Partial<FamilyBackground>;
  lifestyle: Partial<LifestylePreferences>;
  partnerPreferences: Partial<PartnerPreferences>;
  photoPrivacy: PhotoPrivacy;
  hideContactUntilAccepted: boolean;
}

export interface InterestRecord {
  id: string;
  profileId: string;
  direction: "sent" | "received";
  status: InterestStatus;
  type: "standard" | "express";
  note?: string;
  involveFamily?: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: "me" | "them";
  text: string;
  timestamp: string;
  read: boolean;
}

export interface MessageThread {
  id: string;
  profileId: string;
  lastMessageAt: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface NotificationItem {
  id: string;
  type: "interest" | "accepted" | "view" | "verification" | "message";
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  href?: string;
}

export interface SuccessStory {
  id: string;
  coupleName: string;
  location: string;
  weddingYear: string;
  weddingDate: string;
  quote: string;
  story: string;
  photoUrl: string;
  category: "Same City" | "Long Distance" | "Family Introduced" | "Global Match";
}

export interface MembershipPlan {
  id: MembershipTier;
  name: string;
  tagline: string;
  priceMonthly: number;
  priceQuarterly: number;
  priceAnnual: number;
  highlighted?: boolean;
  badge?: string;
  features: {
    label: string;
    included: boolean;
    note?: string;
  }[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  category: "Getting Started" | "Privacy & Trust" | "Membership" | "Matching";
  question: string;
  answer: string;
}

export interface ProfileFilters {
  lookingFor: "any" | Gender;
  minAge: number;
  maxAge: number;
  minHeightCm: number;
  maxHeightCm: number;
  religion: string;
  location: string;
  education: string;
  profession: string;
  maritalStatus: string;
  diet: string;
  smoking: string;
  drinking: string;
  verifiedOnly: boolean;
  query: string;
  sortBy: "recommended" | "newest" | "compatibility";
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: "success" | "info" | "warning" | "error";
}
