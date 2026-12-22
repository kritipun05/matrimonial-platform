import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getBackendStatus } from "@/lib/env";
import { profileService } from "@/lib/services/profileService";

const checkoutSchema = z.object({
  tier: z.enum(["free", "premium", "elite"]),
  billingCycle: z.enum(["monthly", "quarterly", "annual"]),
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid checkout parameters", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const plan = profileService
    .getPlans()
    .find((p) => p.id === parsed.data.tier);
  if (!plan) {
    return NextResponse.json({ error: "Plan not found" }, { status: 404 });
  }

  const amount =
    parsed.data.billingCycle === "monthly"
      ? plan.priceMonthly
      : parsed.data.billingCycle === "quarterly"
      ? plan.priceQuarterly
      : plan.priceAnnual;

  const status = getBackendStatus();

  if (!status.stripeConfigured || amount === 0) {
    return NextResponse.json({
      mode: "demo",
      tier: plan.id,
      billingCycle: parsed.data.billingCycle,
      amount,
      currency: "USD",
      message:
        amount === 0
          ? "Free membership activated."
          : "Stripe credentials not configured; demo subscription confirmation returned.",
      redirectUrl: `${status.appUrl}/dashboard`,
    });
  }

  // Production hook: instantiate Stripe SDK with process.env.STRIPE_SECRET_KEY
  // and create a checkout session referencing the mapped STRIPE_PRICE_* env var.
  return NextResponse.json(
    {
      mode: "production-pending-sdk",
      message:
        "STRIPE_SECRET_KEY detected. Install `stripe` package and bind price IDs in src/app/api/checkout/route.ts.",
    },
    { status: 501 }
  );
}
