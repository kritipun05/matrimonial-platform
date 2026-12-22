import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getBackendStatus } from "@/lib/env";
import { getServerStore } from "@/lib/server/store";
import { profileService } from "@/lib/services/profileService";

const adminActionSchema = z.discriminatedUnion("entity", [
  z.object({
    entity: z.literal("verification"),
    id: z.string().min(1),
    status: z.enum(["approved", "rejected"]),
    reviewerNotes: z.string().max(500).optional(),
  }),
  z.object({
    entity: z.literal("report"),
    id: z.string().min(1),
    status: z.enum(["reviewing", "resolved", "dismissed"]),
  }),
  z.object({
    entity: z.literal("inquiry"),
    id: z.string().min(1),
    status: z.enum(["responded"]),
  }),
]);

export async function GET() {
  const store = getServerStore();
  const backend = getBackendStatus();
  const profiles = profileService.getAll();

  return NextResponse.json({
    backend,
    metrics: {
      totalProfiles: profiles.length,
      verifiedProfiles: profiles.filter((p) => p.verified).length,
      pendingVerifications: store.verifications.filter(
        (v) => v.status === "pending"
      ).length,
      openReports: store.reports.filter((r) => r.status === "open").length,
      newInquiries: store.inquiries.filter((i) => i.status === "new").length,
      activeInterests: store.interests.length,
    },
    verifications: store.verifications,
    reports: store.reports,
    inquiries: store.inquiries,
  });
}

export async function PATCH(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = adminActionSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid moderation action", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const store = getServerStore();
  const data = parsed.data;

  if (data.entity === "verification") {
    const item = store.verifications.find((v) => v.id === data.id);
    if (!item) {
      return NextResponse.json({ error: "Verification not found" }, { status: 404 });
    }
    item.status = data.status;
    if (data.reviewerNotes) item.reviewerNotes = data.reviewerNotes;
    return NextResponse.json({ ok: true, item });
  }

  if (data.entity === "report") {
    const item = store.reports.find((r) => r.id === data.id);
    if (!item) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 });
    }
    item.status = data.status;
    return NextResponse.json({ ok: true, item });
  }

  const item = store.inquiries.find((i) => i.id === data.id);
  if (!item) {
    return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
  }
  item.status = data.status;
  return NextResponse.json({ ok: true, item });
}
