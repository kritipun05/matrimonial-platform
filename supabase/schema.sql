-- ============================================================================
-- Aurelia Matrimony — Supabase PostgreSQL Schema & Row Level Security (RLS)
-- ============================================================================
-- Run this script in your Supabase SQL Editor to provision all tables,
-- indexes, triggers, private storage buckets, and strict privacy policies.

create extension if not exists "pgcrypto";

-- Enumerations ---------------------------------------------------------------
create type public.gender_type as enum ('bride', 'groom');
create type public.membership_tier as enum ('free', 'premium', 'elite');
create type public.photo_privacy_type as enum ('all', 'matches', 'request');
create type public.interest_status as enum ('pending', 'accepted', 'declined');
create type public.interest_type as enum ('standard', 'express');
create type public.marital_status_type as enum (
  'Never Married',
  'Divorced',
  'Widowed',
  'Awaiting Divorce'
);
create type public.verification_status as enum ('pending', 'approved', 'rejected');
create type public.report_status as enum ('open', 'reviewing', 'resolved', 'dismissed');
create type public.user_role as enum ('member', 'moderator', 'admin');

-- Profiles (1:1 with auth.users) ---------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  member_id text unique not null,
  role public.user_role not null default 'member',
  full_name text not null,
  gender public.gender_type not null,
  date_of_birth date not null,
  height_cm integer not null check (height_cm between 120 and 230),
  location text not null default '',
  country text not null default '',
  religion text,
  community text,
  show_religion boolean not null default true,
  marital_status public.marital_status_type not null default 'Never Married',
  profession text not null default '',
  company text not null default '',
  education text not null default '',
  institution text not null default '',
  income_range text,
  short_intro text not null default '',
  about_me text not null default '',
  photo_path text, -- stored in private 'profile-photos' bucket
  gallery_paths text[] not null default '{}',
  photo_privacy public.photo_privacy_type not null default 'all',
  hide_contact_until_accepted boolean not null default true,
  phone text,
  email text,
  verified boolean not null default false,
  verification_tags text[] not null default '{}',
  membership_tier public.membership_tier not null default 'free',
  managed_by text not null default 'Self',
  family_background jsonb not null default '{}'::jsonb,
  lifestyle jsonb not null default '{}'::jsonb,
  partner_preferences jsonb not null default '{}'::jsonb,
  featured boolean not null default false,
  last_active_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_profiles_gender_age on public.profiles (gender, date_of_birth);
create index idx_profiles_location on public.profiles (location);
create index idx_profiles_religion on public.profiles (religion) where show_religion = true;
create index idx_profiles_verified on public.profiles (verified) where verified = true;

-- Interests (Send & Express Interest) ----------------------------------------
create table public.interests (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles(id) on delete cascade,
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  type public.interest_type not null default 'standard',
  status public.interest_status not null default 'pending',
  note text,
  involve_family boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint no_self_interest check (sender_id <> recipient_id),
  unique (sender_id, recipient_id)
);

create index idx_interests_recipient on public.interests (recipient_id, status);
create index idx_interests_sender on public.interests (sender_id, status);

-- Shortlists (Private Bookmarks) ---------------------------------------------
create table public.shortlists (
  user_id uuid not null references public.profiles(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, profile_id)
);

-- Recently Viewed ------------------------------------------------------------
create table public.recently_viewed (
  user_id uuid not null references public.profiles(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  viewed_at timestamptz not null default now(),
  primary key (user_id, profile_id)
);

-- Photo Access Requests ------------------------------------------------------
create table public.photo_access_requests (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references public.profiles(id) on delete cascade,
  target_id uuid not null references public.profiles(id) on delete cascade,
  status public.interest_status not null default 'pending',
  created_at timestamptz not null default now(),
  unique (requester_id, target_id)
);

-- Messaging ------------------------------------------------------------------
create table public.message_threads (
  id uuid primary key default gen_random_uuid(),
  participant_a uuid not null references public.profiles(id) on delete cascade,
  participant_b uuid not null references public.profiles(id) on delete cascade,
  last_message_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (participant_a, participant_b)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.message_threads(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index idx_messages_thread on public.messages (thread_id, created_at);

-- Notifications --------------------------------------------------------------
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null,
  title text not null,
  description text not null,
  href text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index idx_notifications_user on public.notifications (user_id, created_at desc);

-- Verification Requests (Trust & Safety) -------------------------------------
create table public.verification_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  document_type text not null, -- e.g. 'Passport', 'National ID', 'Family Reference'
  document_path text not null, -- private bucket path
  status public.verification_status not null default 'pending',
  reviewer_notes text,
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

-- Safety Reports & Blocks ----------------------------------------------------
create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles(id) on delete set null,
  reported_profile_id uuid not null references public.profiles(id) on delete cascade,
  reason text not null,
  details text,
  status public.report_status not null default 'open',
  created_at timestamptz not null default now()
);

create table public.blocks (
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id)
);

-- Subscriptions (Stripe / Razorpay) ------------------------------------------
create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  provider text not null default 'stripe',
  provider_customer_id text,
  provider_subscription_id text unique,
  tier public.membership_tier not null,
  billing_cycle text not null check (billing_cycle in ('monthly', 'quarterly', 'annual')),
  status text not null,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Contact Concierge Inquiries ------------------------------------------------
create table public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- Updated-at Trigger Helper --------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger trg_interests_updated_at
  before update on public.interests
  for each row execute function public.set_updated_at();

create trigger trg_subscriptions_updated_at
  before update on public.subscriptions
  for each row execute function public.set_updated_at();

-- Helper: Check Admin / Moderator Role ---------------------------------------
create or replace function public.is_staff()
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'moderator')
  );
$$;

-- Helper: Check Mutual Interest Acceptance -----------------------------------
create or replace function public.are_connected(a uuid, b uuid)
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.interests
    where status = 'accepted'
      and ((sender_id = a and recipient_id = b) or (sender_id = b and recipient_id = a))
  );
$$;

-- Row Level Security Policies ------------------------------------------------
alter table public.profiles enable row level security;
alter table public.interests enable row level security;
alter table public.shortlists enable row level security;
alter table public.recently_viewed enable row level security;
alter table public.photo_access_requests enable row level security;
alter table public.message_threads enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;
alter table public.verification_requests enable row level security;
alter table public.reports enable row level security;
alter table public.blocks enable row level security;
alter table public.subscriptions enable row level security;
alter table public.contact_inquiries enable row level security;

-- Profiles: authenticated members see non-blocked profiles; edit own only
create policy "Members view non-blocked profiles" on public.profiles
  for select using (
    auth.uid() = id
    or public.is_staff()
    or not exists (
      select 1 from public.blocks
      where (blocker_id = auth.uid() and blocked_id = profiles.id)
         or (blocker_id = profiles.id and blocked_id = auth.uid())
    )
  );

create policy "Users update own profile" on public.profiles
  for update using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- Interests: sender or recipient only
create policy "View own interests" on public.interests
  for select using (auth.uid() = sender_id or auth.uid() = recipient_id);

create policy "Send interest as self" on public.interests
  for insert with check (auth.uid() = sender_id);

create policy "Recipient responds to interest" on public.interests
  for update using (auth.uid() = recipient_id);

create policy "Sender withdraws pending interest" on public.interests
  for delete using (auth.uid() = sender_id and status = 'pending');

-- Shortlists & Recently Viewed: strictly private to owner
create policy "Owner manages shortlists" on public.shortlists
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Owner manages recently viewed" on public.recently_viewed
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Messaging: participants only, only when connected
create policy "Participants view threads" on public.message_threads
  for select using (auth.uid() = participant_a or auth.uid() = participant_b);

create policy "Participants view messages" on public.messages
  for select using (
    exists (
      select 1 from public.message_threads t
      where t.id = messages.thread_id
        and (auth.uid() = t.participant_a or auth.uid() = t.participant_b)
    )
  );

create policy "Participants send messages" on public.messages
  for insert with check (
    auth.uid() = sender_id and exists (
      select 1 from public.message_threads t
      where t.id = messages.thread_id
        and (auth.uid() = t.participant_a or auth.uid() = t.participant_b)
        and public.are_connected(t.participant_a, t.participant_b)
    )
  );

-- Notifications: owner only
create policy "Owner reads notifications" on public.notifications
  for select using (auth.uid() = user_id);

create policy "Owner marks notifications read" on public.notifications
  for update using (auth.uid() = user_id);

-- Verification Requests: owner submits & views; staff reviews
create policy "Owner submits verification" on public.verification_requests
  for insert with check (auth.uid() = user_id);

create policy "Owner or staff views verification" on public.verification_requests
  for select using (auth.uid() = user_id or public.is_staff());

create policy "Staff updates verification" on public.verification_requests
  for update using (public.is_staff());

-- Reports & Contact Inquiries
create policy "Members create reports" on public.reports
  for insert with check (auth.uid() = reporter_id);

create policy "Staff manages reports" on public.reports
  for all using (public.is_staff());

create policy "Anyone submits contact inquiry" on public.contact_inquiries
  for insert with check (true);

create policy "Staff reads contact inquiries" on public.contact_inquiries
  for select using (public.is_staff());

-- Private Storage Buckets (signed URLs generated server-side)
insert into storage.buckets (id, name, public)
values ('profile-photos', 'profile-photos', false),
       ('verification-docs', 'verification-docs', false)
on conflict (id) do nothing;
