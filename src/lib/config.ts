export const SITE_CONFIG = {
  name: "Aurelia",
  fullName: "Aurelia Matrimony",
  tagline: "Curated Connections for Lifelong Harmony",
  description:
    "A private, refined matrimonial platform helping discerning individuals and families discover compatible life partners.",
  email: "concierge@aureliamatrimony.com",
  phone: "+1 (800) 555-0194",
  address: "745 Fifth Avenue, Suite 1800, New York, NY 10151",
  storageKeys: {
    auth: "aurelia_auth_v1",
    state: "aurelia_state_v1",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse Profiles", href: "/search" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Success Stories", href: "/stories" },
  { label: "Membership Plans", href: "/membership" },
] as const;

export const DASHBOARD_LINKS = [
  { label: "Overview", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Recommended", href: "/dashboard/matches", icon: "Sparkles" },
  { label: "Interests", href: "/dashboard/interests", icon: "Heart" },
  { label: "Shortlisted", href: "/dashboard/shortlisted", icon: "Bookmark" },
  { label: "Recently Viewed", href: "/dashboard/recent", icon: "Clock" },
  { label: "Messages", href: "/dashboard/messages", icon: "MessageSquare" },
  { label: "Edit Profile", href: "/dashboard/profile/edit", icon: "UserPen" },
] as const;

export const FOOTER_LINKS = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Success Stories", href: "/stories" },
    { label: "Membership Plans", href: "/membership" },
  ],
  support: [
    { label: "Contact Us", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
  explore: [
    { label: "Browse Profiles", href: "/search" },
    { label: "Create Profile", href: "/register" },
    { label: "Member Login", href: "/login" },
    { label: "Dashboard", href: "/dashboard" },
  ],
} as const;

export const RELIGION_OPTIONS = [
  "Any",
  "Hindu",
  "Muslim",
  "Christian",
  "Sikh",
  "Buddhist",
  "Jain",
  "Jewish",
  "Spiritual / Interfaith",
  "Prefer not to say",
] as const;

export const LOCATION_OPTIONS = [
  "Any",
  "New York, USA",
  "San Francisco, USA",
  "Chicago, USA",
  "London, UK",
  "Toronto, Canada",
  "Dubai, UAE",
  "Singapore",
  "Sydney, Australia",
  "Mumbai, India",
  "Bengaluru, India",
  "New Delhi, India",
] as const;

export const EDUCATION_OPTIONS = [
  "Any",
  "Bachelor's Degree",
  "Master's Degree",
  "MBA",
  "Doctorate / PhD",
  "MD / Medical",
  "Law (JD / LLM)",
  "Architecture / Design",
] as const;

export const PROFESSION_OPTIONS = [
  "Any",
  "Physician / Surgeon",
  "Software Engineer / Architect",
  "Investment Banker / Finance",
  "Management Consultant",
  "Corporate Lawyer",
  "Entrepreneur / Founder",
  "Architect / Interior Designer",
  "Product Leader",
  "Professor / Researcher",
  "Creative Director",
] as const;

export const MARITAL_STATUS_OPTIONS = [
  "Any",
  "Never Married",
  "Divorced",
  "Widowed",
  "Awaiting Divorce",
] as const;

export const DIET_OPTIONS = [
  "Any",
  "Vegetarian",
  "Non-Vegetarian",
  "Vegan",
  "Pescatarian",
  "Eggetarian",
] as const;

export const SMOKING_DRINKING_OPTIONS = [
  "Any",
  "Never",
  "Occasionally / Socially",
  "Regularly",
] as const;
