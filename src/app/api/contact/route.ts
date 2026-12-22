import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { getServerStore } from "@/lib/server/store";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check your inquiry fields.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const store = getServerStore();
  const inquiry = {
    id: `inq-${Date.now()}`,
    ...parsed.data,
    status: "new" as const,
    createdAt: new Date().toISOString(),
  };

  store.inquiries.unshift(inquiry);

  return NextResponse.json(
    {
      ok: true,
      inquiryId: inquiry.id,
      message: "Your confidential inquiry has been received.",
    },
    { status: 201 }
  );
}
