import type {
  FaqItem,
  InterestRecord,
  MembershipPlan,
  MessageThread,
  NotificationItem,
  SuccessStory,
  UserAccount,
} from "@/lib/types";

export const DEMO_USER: UserAccount = {
  id: "user-demo-001",
  role: "groom",
  fullName: "Arjun Mehta",
  email: "arjun.mehta@example.com",
  phone: "+1 (212) 555-0148",
  dateOfBirth: "1995-05-14",
  gender: "groom",
  membershipTier: "premium",
  verified: true,
  photoUrl: "/images/profiles/rohan.jpg",
  location: "New York, USA",
  heightCm: 181,
  maritalStatus: "Never Married",
  education: "MBA",
  institution: "Columbia Business School",
  profession: "Product Leader",
  company: "Meridian Wealth",
  religion: "Hindu",
  community: "Gujarati",
  showReligion: true,
  aboutMe:
    "Warm, thoughtful, and family-oriented product leader living in New York. I value honesty, meaningful conversation, and balancing career ambition with quiet weekends alongside loved ones.",
  family: {
    familyType: "Nuclear",
    familyValues: "Moderate",
    fatherOccupation: "Architect",
    motherOccupation: "Pediatric Dentist",
    siblings: "1 younger sister (Lawyer in Boston)",
    hometown: "New Jersey, USA",
  },
  lifestyle: {
    diet: "Vegetarian",
    smoking: "Never",
    drinking: "Occasionally / Socially",
    languages: ["English", "Hindi", "Gujarati"],
    hobbies: ["Architectural Walks", "Tennis", "Cooking", "Jazz Vinyl"],
  },
  partnerPreferences: {
    ageRange: [25, 31],
    heightRangeCm: [158, 176],
    education: ["Master's Degree", "MBA", "MD / Medical", "Architecture / Design"],
    locations: ["New York, USA", "London, UK", "Chicago, USA", "Toronto, Canada"],
    religions: ["Hindu", "Jain", "Spiritual / Interfaith"],
    maritalStatus: ["Never Married"],
    diet: ["Vegetarian", "Eggetarian", "Pescatarian"],
    summary:
      "A gracious, emotionally mature partner who cherishes family, warmth, and shared intellectual curiosity.",
  },
  photoPrivacy: "all",
  hideContactUntilAccepted: true,
};

export const INITIAL_INTERESTS: InterestRecord[] = [
  {
    id: "int-001",
    profileId: "prof-001",
    direction: "received",
    status: "pending",
    type: "express",
    note: "Warm greetings Arjun! Both our families appreciated your profile and thoughtful approach to life. We would be delighted to connect.",
    involveFamily: true,
    createdAt: "2026-12-21T16:20:00Z",
  },
  {
    id: "int-002",
    profileId: "prof-005",
    direction: "sent",
    status: "accepted",
    type: "express",
    note: "Hi Meera, I admire your blend of leadership and grounded serenity. Would love to get to know you better.",
    createdAt: "2026-12-18T11:10:00Z",
  },
  {
    id: "int-003",
    profileId: "prof-003",
    direction: "sent",
    status: "pending",
    type: "standard",
    createdAt: "2026-12-20T09:45:00Z",
  },
  {
    id: "int-004",
    profileId: "prof-009",
    direction: "received",
    status: "pending",
    type: "standard",
    createdAt: "2026-12-19T19:05:00Z",
  },
];

export const INITIAL_SHORTLIST = ["prof-001", "prof-005"];
export const INITIAL_RECENT = ["prof-001", "prof-003", "prof-005", "prof-006"];

export const INITIAL_THREADS: MessageThread[] = [
  {
    id: "thread-001",
    profileId: "prof-005",
    lastMessageAt: "2026-12-21T20:14:00Z",
    unreadCount: 1,
    messages: [
      {
        id: "m-1",
        sender: "me",
        text: "Thank you for accepting my interest, Meera! How has your week in Singapore been?",
        timestamp: "2026-12-21T18:30:00Z",
        read: true,
      },
      {
        id: "m-2",
        sender: "them",
        text: "Warm hello Arjun! It has been lovely—quietly gearing up for the holidays with family. I noticed you enjoy architectural walks; any favorite neighborhood in New York?",
        timestamp: "2026-12-21T20:14:00Z",
        read: false,
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-001",
    type: "interest",
    title: "New Express Interest Received",
    description: "Ananya Kapoor expressed interest with a personal family note.",
    timestamp: "2026-12-21T16:20:00Z",
    read: false,
    href: "/dashboard/interests",
  },
  {
    id: "notif-002",
    type: "message",
    title: "New Message from Meera Nair",
    description: "\"I noticed you enjoy architectural walks; any favorite...\"",
    timestamp: "2026-12-21T20:14:00Z",
    read: false,
    href: "/dashboard/messages",
  },
  {
    id: "notif-003",
    type: "accepted",
    title: "Interest Accepted",
    description: "Meera Nair accepted your interest. You may now message privately.",
    timestamp: "2026-12-21T15:02:00Z",
    read: true,
    href: "/dashboard/messages",
  },
  {
    id: "notif-004",
    type: "verification",
    title: "Profile Verification Complete",
    description: "Your identity and phone number now display the Verified Seal.",
    timestamp: "2026-12-16T10:00:00Z",
    read: true,
    href: "/dashboard/profile/edit",
  },
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "story-001",
    coupleName: "Priya & Devansh",
    location: "New York & London",
    weddingYear: "2026",
    weddingDate: "October 2026",
    quote:
      "We never imagined finding someone who felt like home from the very first conversation—both for us and for our families.",
    story:
      "Both of us were tired of rushed apps that never honored the seriousness of marriage. On Aurelia, our thoughtful profiles sparked a genuine three-hour Sunday call between Manhattan and Kensington. Six months later, our parents met over tea in Jaipur, and this October we celebrated surrounded by everyone we cherish.",
    photoUrl: "/images/stories/couple-1.jpg",
    category: "Long Distance",
  },
  {
    id: "story-002",
    coupleName: "Farah & Imran",
    location: "Dubai, UAE",
    weddingYear: "2026",
    weddingDate: "August 2026",
    quote:
      "Privacy and dignity mattered deeply to our parents. Aurelia gave us both peace of mind and a truly sincere beginning.",
    story:
      "Our families wanted a refined platform where character, faith, and shared aspirations came before everything else. Imran's mother sent a polite Express Interest note, and within weeks we discovered an effortless harmony in how we view family, kindness, and life's quiet joys.",
    photoUrl: "/images/stories/couple-2.jpg",
    category: "Family Introduced",
  },
  {
    id: "story-003",
    coupleName: "Sophia & Marcus",
    location: "Toronto, Canada",
    weddingYear: "2025",
    weddingDate: "November 2025",
    quote:
      "It felt less like searching a database and more like being gracefully introduced to your best friend.",
    story:
      "Living in the same city, our paths had never crossed until Aurelia matched us on shared lifestyle, values, and family closeness. Our first coffee turned into an afternoon walk by the lake, and we knew we had found our lifelong partner.",
    photoUrl: "/images/stories/couple-3.jpg",
    category: "Same City",
  },
  {
    id: "story-004",
    coupleName: "Nandini & Karthik",
    location: "Singapore & Sydney",
    weddingYear: "2025",
    weddingDate: "May 2025",
    quote:
      "Every detail—from verified seals to thoughtful preference matching—made us feel completely safe and understood.",
    story:
      "We connected across two time zones and bonded over classical music, slow travel, and our deep respect for our parents. Being able to involve our families comfortably made the entire journey joyful and calm.",
    photoUrl: "/images/stories/couple-4.jpg",
    category: "Global Match",
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "free",
    name: "Free Membership",
    tagline: "Begin your journey with dignity and explore verified profiles at your pace.",
    priceMonthly: 0,
    priceQuarterly: 0,
    priceAnnual: 0,
    ctaLabel: "Create Free Profile",
    features: [
      { label: "Create & verify your matrimonial profile", included: true },
      { label: "Browse verified member profiles", included: true },
      { label: "Advanced search & filter controls", included: true },
      { label: "Send up to 5 standard interests / month", included: true },
      { label: "Shortlist & save favorite profiles", included: true },
      { label: "Personalized Express Interest notes", included: false },
      { label: "Direct private messaging", included: false },
      { label: "View verified contact details after match", included: false },
      { label: "Dedicated relationship concierge", included: false },
    ],
  },
  {
    id: "premium",
    name: "Premium Membership",
    tagline: "Thoughtful tools for individuals and families actively seeking meaningful harmony.",
    priceMonthly: 49,
    priceQuarterly: 119,
    priceAnnual: 389,
    highlighted: true,
    badge: "Most Chosen",
    ctaLabel: "Choose Premium",
    features: [
      { label: "Everything in Free Membership", included: true },
      { label: "Unlimited standard & Express Interests", included: true },
      { label: "Unlimited private messaging with matches", included: true },
      { label: "View verified contact details on acceptance", included: true },
      { label: "See who viewed and shortlisted your profile", included: true },
      { label: "Priority placement in search results", included: true },
      { label: "Photo privacy & selective access controls", included: true },
      { label: "Dedicated relationship concierge", included: false },
      { label: "Hand-curated family introductions", included: false },
    ],
  },
  {
    id: "elite",
    name: "Elite Membership",
    tagline: "Bespoke, confidential matchmaking guided by a dedicated senior relationship advisor.",
    priceMonthly: 149,
    priceQuarterly: 389,
    priceAnnual: 1290,
    badge: "Private Concierge",
    ctaLabel: "Apply for Elite",
    features: [
      { label: "Everything in Premium Membership", included: true },
      { label: "Dedicated Senior Relationship Advisor", included: true },
      { label: "Hand-curated, vetted introductions monthly", included: true },
      { label: "Complete discreet / incognito profile mode", included: true },
      { label: "Family-assisted coordination & scheduling", included: true },
      { label: "Executive editorial profile refinement", included: true },
      { label: "Priority ID & family verification review", included: true },
      { label: "VIP invitations to private member gatherings", included: true },
      { label: "Concierge feedback after every introduction", included: true },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Privacy & Trust",
    question: "How does Aurelia verify member profiles?",
    answer:
      "Every member completes email and phone OTP verification at onboarding. Optional government ID, education, income, and family verification checks are reviewed manually by our Trust & Safety team before awarding the gold Verified Seal.",
  },
  {
    id: "faq-2",
    category: "Privacy & Trust",
    question: "Who can view my photographs and contact information?",
    answer:
      "You maintain full control over visibility. Choose whether photos are visible to all verified members, mutual matches only, or on private request. Phone numbers and emails remain masked until you explicitly accept an interest.",
  },
  {
    id: "faq-3",
    category: "Getting Started",
    question: "Can parents or siblings manage a profile on behalf of a loved one?",
    answer:
      "Yes. Many families thoughtfully collaborate on Aurelia. You can clearly indicate whether a profile is managed by Self, Parents, Sibling, or Family, and include family introduction notes when sending Express Interests.",
  },
  {
    id: "faq-4",
    category: "Matching",
    question: "How does compatibility matching work?",
    answer:
      "Our matching engine considers age, education, lifestyle habits, location goals, family values, and stated partner preferences—highlighting harmonious matches rather than overwhelming you with endless casual browsing.",
  },
  {
    id: "faq-5",
    category: "Membership",
    question: "What is the difference between Send Interest and Express Interest?",
    answer:
      "Send Interest lets you politely notify a profile of your mutual interest in one click. Express Interest opens a personal note composer—letting you introduce yourself warmly or invite family dialogue right from the first step.",
  },
  {
    id: "faq-6",
    category: "Membership",
    question: "Can I pause or cancel my membership at any time?",
    answer:
      "Absolutely. Whether you need a quiet break or have found your life partner, you may pause visibility or cancel renewal directly from your dashboard settings with no hidden obligations.",
  },
];
