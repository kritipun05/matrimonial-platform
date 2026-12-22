"use client";

import Link from "next/link";
import {
  Heart,
  Send,
  Bookmark,
  Clock,
  CheckCircle2,
  Circle,
  ArrowRight,
  Bell,
  UserPen,
} from "lucide-react";
import { useApp } from "@/context/AppProvider";
import { profileService } from "@/lib/services/profileService";
import { calculateProfileCompletion, formatRelativeDate } from "@/lib/utils";
import { CompletionRing } from "@/components/dashboard/CompletionRing";
import { ProfileCard } from "@/components/profiles/ProfileCard";
import { Badge, Button, Card } from "@/components/ui";

export default function DashboardOverviewPage() {
  const {
    user,
    interests,
    shortlistedIds,
    recentlyViewedIds,
    notifications,
    unreadNotificationCount,
  } = useApp();

  const { percentage, items } = calculateProfileCompletion(user);

  const receivedPending = interests.filter(
    (i) => i.direction === "received" && i.status === "pending"
  ).length;
  const sentTotal = interests.filter((i) => i.direction === "sent").length;

  const recommended = profileService
    .getAll()
    .filter((p) => (user ? p.gender !== user.gender : true))
    .slice(0, 3);

  const stats = [
    {
      label: "Received Interests",
      value: receivedPending,
      sub: "Awaiting reply",
      href: "/dashboard/interests",
      icon: Heart,
    },
    {
      label: "Sent Interests",
      value: sentTotal,
      sub: "Delivered politely",
      href: "/dashboard/interests",
      icon: Send,
    },
    {
      label: "Shortlisted",
      value: shortlistedIds.length,
      sub: "Saved privately",
      href: "/dashboard/shortlisted",
      icon: Bookmark,
    },
    {
      label: "Recently Viewed",
      value: recentlyViewedIds.length,
      sub: "Profiles explored",
      href: "/dashboard/recent",
      icon: Clock,
    },
  ];

  return (
    <div className="space-y-7">
      {/* Welcome Banner */}
      <Card variant="luxury" className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="h-px w-6 bg-gold" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Personal Hub
            </span>
          </div>
          <h1 className="font-serif text-3xl font-semibold text-charcoal">
            Welcome back,{" "}
            <span className="italic font-medium text-burgundy">
              {user?.fullName.split(" ")[0] ?? "Member"}
            </span>
          </h1>
          <p className="text-sm text-muted max-w-xl leading-relaxed">
            Here is a calm summary of your curated matches, family-ready
            interests, and recent profile activity.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <CompletionRing percentage={percentage} />
          <div className="hidden sm:block space-y-1">
            <p className="text-sm font-semibold text-charcoal">
              Profile Completion
            </p>
            <p className="text-xs text-muted max-w-[150px]">
              {percentage === 100
                ? "Your profile shines with complete details."
                : "Complete remaining steps for stronger matches."}
            </p>
            <Link
              href="/dashboard/profile/edit"
              className="inline-flex items-center gap-1 text-xs font-semibold text-burgundy hover:text-burgundy-dark pt-0.5"
            >
              <UserPen className="h-3.5 w-3.5" strokeWidth={1.7} />
              Edit Profile
            </Link>
          </div>
        </div>
      </Card>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.label} href={stat.href} className="group">
              <Card
                hoverable
                className="p-5 h-full flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy-soft text-burgundy border border-gold/40">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.6} />
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-burgundy"
                    strokeWidth={1.6}
                  />
                </div>
                <div>
                  <p className="font-serif text-3xl font-semibold text-charcoal tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-sm font-medium text-charcoal mt-0.5">
                    {stat.label}
                  </p>
                  <p className="text-xs text-muted">{stat.sub}</p>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Checklist + Notifications Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <Card className="xl:col-span-6 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              Completion Checklist
            </h2>
            <Badge variant={percentage === 100 ? "success" : "gold"}>
              {percentage}%
            </Badge>
          </div>
          <ul className="space-y-2.5">
            {items.map((item) => (
              <li key={item.label}>
                <Link
                  href={`/dashboard/profile/edit?tab=${item.tab}`}
                  className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm hover:bg-beige/65 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    {item.completed ? (
                      <CheckCircle2
                        className="h-4 w-4 text-success shrink-0"
                        strokeWidth={2}
                      />
                    ) : (
                      <Circle
                        className="h-4 w-4 text-gold-dark shrink-0"
                        strokeWidth={1.7}
                      />
                    )}
                    <span
                      className={
                        item.completed
                          ? "text-muted line-through"
                          : "text-charcoal font-medium"
                      }
                    >
                      {item.label}
                    </span>
                  </span>
                  <span className="text-xs font-medium text-gold-dark tabular-nums">
                    +{item.weight}%
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="xl:col-span-6 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="font-serif text-xl font-semibold text-charcoal flex items-center gap-2">
              <Bell className="h-4.5 w-4.5 text-burgundy" strokeWidth={1.6} />
              Recent Notifications
            </h2>
            {unreadNotificationCount > 0 && (
              <Badge variant="burgundy">{unreadNotificationCount} unread</Badge>
            )}
          </div>
          <ul className="space-y-3">
            {notifications.slice(0, 4).map((notif) => (
              <li
                key={notif.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-border bg-ivory p-3.5"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    {!notif.read && (
                      <span className="h-2 w-2 rounded-full bg-burgundy shrink-0" />
                    )}
                    <p className="text-sm font-medium text-charcoal truncate">
                      {notif.title}
                    </p>
                  </div>
                  <p className="text-xs text-muted leading-snug">
                    {notif.description}
                  </p>
                </div>
                <span className="text-[11px] text-subtle whitespace-nowrap shrink-0">
                  {formatRelativeDate(notif.timestamp)}
                </span>
              </li>
            ))}
          </ul>
          <Link href="/dashboard/messages?tab=notifications" className="block">
            <Button variant="outline" size="sm" fullWidth>
              View All Messages &amp; Notifications
            </Button>
          </Link>
        </Card>
      </div>

      {/* Recommended Matches Preview */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              Recommended Matches
            </h2>
            <p className="text-sm text-muted">
              Curated profiles aligned with your preferences and values.
            </p>
          </div>
          <Link href="/dashboard/matches">
            <Button variant="outline" size="sm">
              View All
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {recommended.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} />
          ))}
        </div>
      </section>
    </div>
  );
}
