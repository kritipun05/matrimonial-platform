import { NextRequest, NextResponse } from "next/server";
import { getBackendStatus } from "@/lib/env";

export async function POST(request: NextRequest) {
  const status = getBackendStatus();
  const signature = request.headers.get("stripe-signature");

  if (!status.stripeConfigured) {
    return NextResponse.json(
      { ok: false, error: "Stripe webhook secret is not configured." },
      { status: 503 }
    );
  }

  if (!signature) {
    return NextResponse.json(
      { ok: false, error: "Missing stripe-signature header." },
      { status: 400 }
    );
  }

  // Production implementation:
  // 1. Read raw body via await request.text()
  // 2. Verify with stripe.webhooks.constructEvent(rawBody, signature, process.env.STRIPE_WEBHOOK_SECRET!)
  // 3. Handle checkout.session.completed, customer.subscription.updated, customer.subscription.deleted
  // 4. Update public.subscriptions and public.profiles.membership_tier in Supabase.
  return NextResponse.json({
    ok: true,
    received: true,
    note: "Verify signature with Stripe SDK before updating subscription records.",
  });
}
