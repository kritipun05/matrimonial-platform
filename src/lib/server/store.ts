import {
  INITIAL_INTERESTS,
  INITIAL_THREADS,
} from "@/data/content";
import type { InterestRecord, MessageThread } from "@/lib/types";

export interface ContactInquiryRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "responded";
  createdAt: string;
}

export interface ReportRecord {
  id: string;
  profileId: string;
  reason: string;
  details?: string;
  status: "open" | "reviewing" | "resolved" | "dismissed";
  createdAt: string;
}

export interface VerificationRequestRecord {
  id: string;
  profileId: string;
  memberName: string;
  documentType: "Government ID" | "Passport" | "Family Reference";
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
  reviewerNotes?: string;
}

interface ServerStore {
  interests: InterestRecord[];
  threads: MessageThread[];
  inquiries: ContactInquiryRecord[];
  reports: ReportRecord[];
  verifications: VerificationRequestRecord[];
}

const globalForStore = globalThis as typeof globalThis & {
  __aureliaServerStore?: ServerStore;
};

function createInitialStore(): ServerStore {
  return {
    interests: [...INITIAL_INTERESTS],
    threads: [...INITIAL_THREADS],
    inquiries: [
      {
        id: "inq-001",
        name: "Dr. Rajiv Kapoor",
        email: "r.kapoor@example.com",
        subject: "Elite Concierge Inquiry",
        message:
          "We would like to arrange a discreet consultation for our daughter based in New York.",
        status: "new",
        createdAt: "2026-12-21T14:10:00Z",
      },
    ],
    reports: [
      {
        id: "rep-001",
        profileId: "prof-007",
        reason: "Verification Check",
        details: "Member requested manual confirmation of university affiliation.",
        status: "open",
        createdAt: "2026-12-20T11:30:00Z",
      },
    ],
    verifications: [
      {
        id: "ver-001",
        profileId: "prof-005",
        memberName: "Meera Nair",
        documentType: "Passport",
        submittedAt: "2026-12-21T08:20:00Z",
        status: "pending",
      },
      {
        id: "ver-002",
        profileId: "prof-008",
        memberName: "Vikramjit Gill",
        documentType: "Government ID",
        submittedAt: "2026-12-21T12:05:00Z",
        status: "pending",
      },
      {
        id: "ver-003",
        profileId: "prof-003",
        memberName: "Zoya Siddiqui",
        documentType: "Family Reference",
        submittedAt: "2026-12-19T16:40:00Z",
        status: "approved",
        reviewerNotes: "Verified via family concierge call.",
      },
    ],
  };
}

/**
 * In-memory preview repository. Replace each helper with Supabase queries
 * once NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are configured.
 */
export function getServerStore(): ServerStore {
  if (!globalForStore.__aureliaServerStore) {
    globalForStore.__aureliaServerStore = createInitialStore();
  }
  return globalForStore.__aureliaServerStore;
}
