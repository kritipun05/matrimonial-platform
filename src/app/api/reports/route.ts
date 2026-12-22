import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getServerStore } from "@/lib/server/store";

const reportSchema = z.object({
  profileId: z.string().min(1),
  reason: z.string().min(2).max(120),
  details: z.string().max(1000).optional(),
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = reportSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid report payload", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const store = getServerStore();
  const report = {
    id: `rep-${Date.now()}`,
    profileId: parsed.data.profileId,
    reason: parsed.data.reason,
    details: parsed.data.details,
    status: "open" as const,
    createdAt: new Date().toISOString(),
  };

  store.reports.unshift(report);
  return NextResponse.json({ ok: true, report }, { status: 201 });
}
