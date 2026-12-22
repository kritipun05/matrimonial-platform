# Aurelia Matrimony — Backend & Production Launch Guide

Phase 8 establishes the full backend contract, PostgreSQL schema with Row Level Security (RLS), REST API routes, Stripe webhook skeleton, and Trust & Safety moderation console (`/admin`).

Out of the box (with no environment variables set), the app runs safely in **preview mode** using the typed server-side store (`src/lib/server/store.ts`) alongside `localStorage` client persistence.

---

## 1. Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in the keys for each service you wish to enable:
- **Supabase**: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- **Stripe**: `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and `STRIPE_PRICE_*` IDs
- **Email (optional)**: `RESEND_API_KEY`, `EMAIL_FROM`

---

## 2. Database, Auth & Private Storage (Supabase)

1. Create a new Supabase project.
2. Open the **SQL Editor** and execute `supabase/schema.sql`.
   - Creates enums and tables (`profiles`, `interests`, `shortlists`, `recently_viewed`, `photo_access_requests`, `message_threads`, `messages`, `notifications`, `verification_requests`, `reports`, `blocks`, `subscriptions`, `contact_inquiries`).
   - Enables **Row Level Security (RLS)** on every table so members only see non-blocked profiles, manage their own shortlists/interests, and read messages only after mutual interest acceptance.
   - Creates two **private** storage buckets: `profile-photos` and `verification-docs`.
3. In **Authentication → Providers**, enable:
   - **Phone OTP** (via Twilio / MessageBird)
   - **Email** (magic link or password)
   - **Google** & **Apple** OAuth
4. Install the SDK when switching from preview store to live Supabase:
   ```bash
   npm install @supabase/supabase-js @supabase/ssr
   ```
5. Replace the in-memory helpers in `src/lib/server/store.ts` with typed Supabase queries and generate short-lived signed URLs (`createSignedUrl`) for privacy-gated photos.

---

## 3. Payments & Subscriptions (Stripe)

1. Create **Premium** and **Elite** recurring products (Monthly, Quarterly, Annual) in Stripe and copy their Price IDs into `.env.local`.
2. Install the SDK:
   ```bash
   npm install stripe
   ```
3. Point a Stripe webhook to `POST /api/webhooks/stripe` listening to:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
4. Verify the webhook signature in `src/app/api/webhooks/stripe/route.ts` before updating `public.subscriptions` and `public.profiles.membership_tier`.

---

## 4. Built-in API Routes

| Endpoint | Methods | Purpose |
| :--- | :--- | :--- |
| `/api/health` | `GET` | Live readiness check for database, payments, email & storage |
| `/api/profiles` | `GET` | Filtered, sorted, paginated server-side profile discovery |
| `/api/profiles/[id]` | `GET` | Single profile dossier with privacy/religion masking |
| `/api/interests` | `GET`, `POST`, `PATCH`, `DELETE` | Send, accept/decline (auto-opens thread), withdraw interests |
| `/api/messages` | `GET`, `POST` | List threads & send messages |
| `/api/contact` | `POST` | Persist confidential concierge inquiries (wired from `/contact`) |
| `/api/reports` | `POST` | Submit discreet safety reports (wired from `/profiles/[id]`) |
| `/api/admin/overview` | `GET`, `PATCH` | Moderation metrics, verification approvals, report triage |
| `/api/checkout` | `POST` | Checkout session handler (wired from `/membership`) |
| `/api/webhooks/stripe` | `POST` | Stripe subscription lifecycle webhook |

---

## 5. Trust & Safety Console

Visit `/admin` to review:
- Live backend integration status (`/api/health`)
- Pending identity & family verification requests (*Approve Seal* / *Reject*)
- Open member safety reports (*Resolve* / *Dismiss*)
- Confidential concierge inquiries submitted via `/contact` (*Mark Responded*)

> **Production Security Note**: Before deploying publicly, protect `/admin` and `/api/admin/*` with Supabase Auth middleware checking `role in ('admin', 'moderator')`.
