"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  Heart,
  Bookmark,
  Clock,
  MessageSquare,
  UserPen,
  LogOut,
  Menu,
  Lock,
  ArrowRight,
  Crown,
} from "lucide-react";
import { useApp } from "@/context/AppProvider";
import { cn, calculateProfileCompletion } from "@/lib/utils";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Avatar, Badge, Button, Card, Drawer } from "@/components/ui";

const SIDEBAR_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Recommended", href: "/dashboard/matches", icon: Sparkles },
  { label: "Interests", href: "/dashboard/interests", icon: Heart },
  { label: "Shortlisted", href: "/dashboard/shortlisted", icon: Bookmark },
  { label: "Recently Viewed", href: "/dashboard/recent", icon: Clock },
  { label: "Messages", href: "/dashboard/messages", icon: MessageSquare },
  { label: "Edit Profile", href: "/dashboard/profile/edit", icon: UserPen },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    hydrated,
    user,
    isAuthenticated,
    loginDemo,
    logout,
    interests,
    unreadMessageCount,
    unreadNotificationCount,
  } = useApp();

  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);

  const pendingReceived = interests.filter(
    (i) => i.direction === "received" && i.status === "pending"
  ).length;
  const { percentage } = calculateProfileCompletion(user);

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav className="space-y-1" aria-label="Dashboard navigation">
      {SIDEBAR_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.href);
        const badgeCount =
          item.href === "/dashboard/interests"
            ? pendingReceived
            : item.href === "/dashboard/messages"
            ? unreadMessageCount + unreadNotificationCount
            : 0;

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200",
              active
                ? "bg-burgundy text-ivory shadow-[var(--shadow-soft)]"
                : "text-charcoal/85 hover:bg-beige hover:text-burgundy"
            )}
          >
            <span className="flex items-center gap-3 min-w-0">
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  active ? "text-gold-light" : "text-gold-dark"
                )}
                strokeWidth={1.7}
              />
              <span className="truncate">{item.label}</span>
            </span>
            {badgeCount > 0 && (
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                  active
                    ? "bg-gold text-charcoal"
                    : "bg-burgundy-soft text-burgundy"
                )}
              >
                {badgeCount}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  // Elegant Auth Gate if not logged in
  if (hydrated && !isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col bg-ivory">
        <Navbar />
        <main className="flex-1 pt-[76px] flex items-center justify-center px-4 py-16">
          <Card variant="luxury" className="max-w-lg w-full p-8 sm:p-10 text-center space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-soft border border-gold/55 text-burgundy">
              <Lock className="h-6 w-6" strokeWidth={1.6} />
            </div>
            <div className="space-y-2">
              <h1 className="font-serif text-3xl font-semibold text-charcoal">
                Your Private Dashboard
              </h1>
              <p className="text-sm text-muted leading-relaxed">
                Sign in to review recommended matches, respond to received
                interests, message connections privately, and manage your
                profile visibility.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Button variant="primary" size="lg" onClick={loginDemo}>
                <Sparkles className="h-4 w-4" strokeWidth={1.7} />
                Preview with Demo Account
              </Button>
              <Link href="/login">
                <Button variant="outline" size="lg" fullWidth>
                  Sign In
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Button>
              </Link>
            </div>
            <p className="text-xs text-subtle pt-2">
              New here?{" "}
              <Link href="/register" className="text-burgundy underline underline-offset-2">
                Create your free profile
              </Link>
            </p>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-beige/35">
      <Navbar />

      <div className="flex-1 pt-[76px]">
        <div className="container-luxury py-6 md:py-8">
          {/* Mobile Dashboard Header Strip */}
          <div className="lg:hidden mb-5 flex items-center justify-between gap-3 rounded-2xl bg-surface border border-border px-4 py-3 shadow-[var(--shadow-soft)]">
            <div className="flex items-center gap-3 min-w-0">
              <Avatar
                src={user?.photoUrl}
                name={user?.fullName ?? "Member"}
                size="sm"
                ring
              />
              <div className="min-w-0">
                <p className="font-serif text-base font-semibold text-charcoal truncate">
                  {user?.fullName ?? "Loading…"}
                </p>
                <p className="text-[11px] text-muted tabular-nums">
                  {percentage}% profile complete
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMobileNavOpen(true)}
            >
              <Menu className="h-4 w-4" strokeWidth={1.7} />
              Menu
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex lg:col-span-3 lg:sticky lg:top-24 flex-col gap-5">
              <Card variant="luxury" className="p-5 space-y-4">
                <div className="flex items-center gap-3.5 pb-4 border-b border-border">
                  <Avatar
                    src={user?.photoUrl}
                    name={user?.fullName ?? "Member"}
                    size="lg"
                    ring
                  />
                  <div className="min-w-0">
                    <p className="font-serif text-lg font-semibold text-charcoal truncate">
                      {user?.fullName ?? "Member"}
                    </p>
                    <div className="mt-1">
                      <Badge
                        variant={
                          user?.membershipTier === "elite"
                            ? "gold"
                            : user?.membershipTier === "premium"
                            ? "burgundy"
                            : "default"
                        }
                      >
                        {user?.membershipTier !== "free" && (
                          <Crown className="h-3 w-3" strokeWidth={1.7} />
                        )}
                        <span className="capitalize">
                          {user?.membershipTier ?? "free"} Plan
                        </span>
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Mini completion bar */}
                <div className="space-y-1.5 pb-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted">Profile strength</span>
                    <span className="font-semibold text-burgundy tabular-nums">
                      {percentage}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-beige-deep">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-burgundy to-gold transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>

                {renderNavLinks()}

                <div className="pt-3 border-t border-border space-y-2">
                  {user?.membershipTier === "free" && (
                    <Link href="/membership" className="block">
                      <Button variant="gold" size="sm" fullWidth>
                        <Crown className="h-3.5 w-3.5" strokeWidth={1.7} />
                        Upgrade to Premium
                      </Button>
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={logout}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm text-error hover:bg-error-soft transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" strokeWidth={1.6} />
                    Sign Out
                  </button>
                </div>
              </Card>
            </aside>

            {/* Main Dashboard Content */}
            <main className="lg:col-span-9 min-w-0">{children}</main>
          </div>
        </div>
      </div>

      <Footer />

      {/* Mobile Sidebar Drawer */}
      <Drawer
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        title="Dashboard Menu"
        side="left"
      >
        <div className="flex flex-col h-full justify-between gap-6">
          <div className="space-y-5">
            {renderNavLinks(() => setMobileNavOpen(false))}
          </div>
          <div className="pt-4 border-t border-border">
            <Button
              variant="outline"
              fullWidth
              onClick={() => {
                setMobileNavOpen(false);
                logout();
              }}
            >
              <LogOut className="h-4 w-4" strokeWidth={1.6} />
              Sign Out
            </Button>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
