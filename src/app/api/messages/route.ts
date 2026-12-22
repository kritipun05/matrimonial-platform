import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getServerStore } from "@/lib/server/store";

const sendMessageSchema = z.object({
  profileId: z.string().min(1),
  text: z.string().trim().min(1).max(2000),
});

export async function GET() {
  const store = getServerStore();
  return NextResponse.json({ threads: store.threads });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = sendMessageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid message payload", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const store = getServerStore();
  const now = new Date().toISOString();
  const msg = {
    id: `m-${Date.now()}`,
    sender: "me" as const,
    text: parsed.data.text,
    timestamp: now,
    read: true,
  };

  let thread = store.threads.find((t) => t.profileId === parsed.data.profileId);
  if (thread) {
    thread.messages.push(msg);
    thread.lastMessageAt = now;
  } else {
    thread = {
      id: `thread-${Date.now()}`,
      profileId: parsed.data.profileId,
      lastMessageAt: now,
      unreadCount: 0,
      messages: [msg],
    };
    store.threads.unshift(thread);
  }

  return NextResponse.json({ thread, message: msg }, { status: 201 });
}
