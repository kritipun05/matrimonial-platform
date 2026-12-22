import { NextResponse } from "next/server";
import { getBackendStatus } from "@/lib/env";
import { profileService } from "@/lib/services/profileService";

export async function GET() {
  const status = getBackendStatus();
  return NextResponse.json({
    ok: true,
    service: "Aurelia Matrimony API",
    timestamp: new Date().toISOString(),
    mode: status.mode,
    integrations: {
      database: status.supabaseConfigured ? "connected" : "preview-memory",
      payments: status.stripeConfigured ? "connected" : "demo-checkout",
      email: status.emailConfigured ? "connected" : "console-log",
      mediaStorage: status.supabaseConfigured
        ? "supabase-private-bucket"
        : "local-public-assets",
    },
    stats: {
      seededProfiles: profileService.getAll().length,
      stories: profileService.getStories().length,
      plans: profileService.getPlans().length,
    },
  });
}
