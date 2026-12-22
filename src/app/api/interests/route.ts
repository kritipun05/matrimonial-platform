import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getServerStore } from "@/lib/server/store";
import { profileService } from "@/lib/services/profileService";

const createInterestSchema = z.object({
  profileId: z.string().min(1),
  type: z.enum(["standard", "express"]).default("standard"),
  note: z.string().max(1000).optional(),
  involveFamily: z.boolean().optional(),
});

const patchInterestSchema = z.object({
  interestId: z.string().min(1),
  status: z.enum(["accepted", "declined"]),
});

export async function GET() {
  const store = getServerStore();
  return NextResponse.json({ interests: store.interests });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = createInterestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid interest payload", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const profile = profileService.getById(parsed.data.profileId);
  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  const store = getServerStore();
  const existing = store.interests.find(
    (i) => i.profileId === parsed.data.profileId && i.direction === "sent"
  );
  if (existing) {
    return NextResponse.json(
      { error: "Interest already sent", interest: existing },
      { status: 409 }
    );
  }

  const record = {
    id: `int-${Date.now()}`,
    profileId: parsed.data.profileId,
    direction: "sent" as const,
    status: "pending" as const,
    type: parsed.data.type,
    note: parsed.data.note,
    involveFamily: parsed.data.involveFamily,
    createdAt: new Date().toISOString(),
  };

  store.interests.unshift(record);
  return NextResponse.json({ interest: record }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = patchInterestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid update payload", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const store = getServerStore();
  const target = store.interests.find((i) => i.id === parsed.data.interestId);
  if (!target) {
    return NextResponse.json({ error: "Interest not found" }, { status: 404 });
  }

  target.status = parsed.data.status;

  if (
    parsed.data.status === "accepted" &&
    !store.threads.some((t) => t.profileId === target.profileId)
  ) {
    store.threads.unshift({
      id: `thread-${Date.now()}`,
      profileId: target.profileId,
      lastMessageAt: new Date().toISOString(),
      unreadCount: 0,
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: "them",
          text:
            target.note ||
            "Thank you for accepting. Looking forward to getting to know each other.",
          timestamp: new Date().toISOString(),
          read: true,
        },
      ],
    });
  }

  return NextResponse.json({ interest: target });
}

export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing interest id" }, { status: 400 });
  }

  const store = getServerStore();
  const idx = store.interests.findIndex((i) => i.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Interest not found" }, { status: 404 });
  }

  store.interests.splice(idx, 1);
  return NextResponse.json({ ok: true });
}
