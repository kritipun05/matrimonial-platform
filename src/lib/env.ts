export interface BackendStatus {
  mode: "preview" | "production";
  supabaseConfigured: boolean;
  stripeConfigured: boolean;
  emailConfigured: boolean;
  appUrl: string;
}

export function getBackendStatus(): BackendStatus {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const stripeConfigured = Boolean(
    process.env.STRIPE_SECRET_KEY && process.env.STRIPE_WEBHOOK_SECRET
  );
  const emailConfigured = Boolean(process.env.RESEND_API_KEY);

  return {
    mode: supabaseConfigured ? "production" : "preview",
    supabaseConfigured,
    stripeConfigured,
    emailConfigured,
    appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  };
}
