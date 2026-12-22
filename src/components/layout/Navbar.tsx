"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  ChevronDown,
  LayoutDashboard,
  MessageSquare,
  UserPen,
  LogOut,
  Heart,
  Bookmark,
} from "lucide-react";
import { NAV_LINKS } from "@/lib/config";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppProvider";
import { Logo } from "./Logo";
import { Avatar, Button, Drawer } from "@/components/ui";

export function Navbar({ transparentOverHero = false }: { transparentOverHero?: boolean }) {
  const pathname = usePathname();
  const { user, isAuthenticated, logout, unreadMessageCount, unreadNotificationCount } =
    useApp();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [accountOpen, setAccountOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const isTransparent = transparentOverHero && !scrolled;

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-out",
          isTransparent
            ? "bg-gradient-to-b from-charcoal/55 to-transparent border-b border-ivory/10"
            : "glass-ivory border-b border-border shadow-[var(--shadow-soft)]"
        )}
      >
        <div className="container-luxury flex h-[76px] items-center justify-between gap-4">
          {/* Logo */}
          <Logo variant={isTransparent ? "light" : "dark"} />

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3.5 py-2 text-[14px] font-medium rounded-lg transition-colors duration-200 whitespace-nowrap",
                    isTransparent
                      ? active
                        ? "text-gold-light"
                        : "text-ivory/90 hover:text-ivory hover:bg-ivory/10"
                      : active
                      ? "text-burgundy bg-burgundy-soft/70"
                      : "text-charcoal/85 hover:text-burgundy hover:bg-beige/70"
                  )}
                >
                  {link.label}
                  {active && !isTransparent && (
                    <span className="absolute inset-x-3.5 bottom-1 h-[1.5px] rounded-full bg-gold-dark" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Auth Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            {isAuthenticated && user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setAccountOpen((prev) => !prev)}
                  className={cn(
                    "flex items-center gap-2.5 rounded-full border py-1 pl-1 pr-3 transition-all cursor-pointer",
                    isTransparent
                      ? "border-ivory/25 bg-ivory/10 text-ivory hover:bg-ivory/20"
                      : "border-border bg-surface text-charcoal hover:border-gold/60 shadow-[var(--shadow-soft)]"
                  )}
                  aria-expanded={accountOpen}
                  aria-haspopup="menu"
                >
                  <Avatar src={user.photoUrl} name={user.fullName} size="sm" />
                  <span className="text-sm font-medium max-w-[110px] truncate">
                    {user.fullName.split(" ")[0]}
                  </span>
                  {(unreadMessageCount > 0 || unreadNotificationCount > 0) && (
                    <span
                      className="h-2 w-2 rounded-full bg-burgundy ring-2 ring-ivory"
                      aria-label="Unread updates"
                    />
                  )}
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-200",
                      accountOpen && "rotate-180"
                    )}
                    strokeWidth={1.6}
                  />
                </button>

                {accountOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2.5 w-60 rounded-2xl border border-gold/40 bg-ivory p-2 shadow-[var(--shadow-elevated)]"
                  >
                    <div className="px-3 py-2.5 border-b border-border mb-1.5">
                      <p className="text-sm font-semibold text-charcoal truncate">
                        {user.fullName}
                      </p>
                      <p className="text-xs text-muted capitalize">
                        {user.membershipTier} Member
                      </p>
                    </div>
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-charcoal hover:bg-beige hover:text-burgundy transition-colors"
                    >
                      <LayoutDashboard className="h-4 w-4" strokeWidth={1.6} />
                      Dashboard
                    </Link>
                    <Link
                      href="/dashboard/interests"
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-charcoal hover:bg-beige hover:text-burgundy transition-colors"
                    >
                      <Heart className="h-4 w-4" strokeWidth={1.6} />
                      Interests
                    </Link>
                    <Link
                      href="/dashboard/shortlisted"
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-charcoal hover:bg-beige hover:text-burgundy transition-colors"
                    >
                      <Bookmark className="h-4 w-4" strokeWidth={1.6} />
                      Shortlisted
                    </Link>
                    <Link
                      href="/dashboard/messages"
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-charcoal hover:bg-beige hover:text-burgundy transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <MessageSquare className="h-4 w-4" strokeWidth={1.6} />
                        Messages
                      </span>
                      {unreadMessageCount > 0 && (
                        <span className="rounded-full bg-burgundy px-1.5 py-0.5 text-[11px] font-medium text-ivory tabular-nums">
                          {unreadMessageCount}
                        </span>
                      )}
                    </Link>
                    <Link
                      href="/dashboard/profile/edit"
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-charcoal hover:bg-beige hover:text-burgundy transition-colors"
                    >
                      <UserPen className="h-4 w-4" strokeWidth={1.6} />
                      Edit Profile
                    </Link>
                    <div className="my-1.5 border-t border-border" />
                    <button
                      type="button"
                      onClick={() => {
                        setAccountOpen(false);
                        logout();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-error hover:bg-error-soft transition-colors cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" strokeWidth={1.6} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-xl transition-colors",
                    isTransparent
                      ? "text-ivory hover:bg-ivory/15"
                      : "text-charcoal hover:text-burgundy hover:bg-beige/70"
                  )}
                >
                  Login
                </Link>
                <Link href="/register">
                  <Button
                    variant={isTransparent ? "gold" : "primary"}
                    size="sm"
                    className="h-10 px-5 rounded-xl"
                  >
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={cn(
              "inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border transition-colors cursor-pointer",
              isTransparent
                ? "border-ivory/30 text-ivory hover:bg-ivory/15"
                : "border-border text-charcoal hover:bg-beige"
            )}
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" strokeWidth={1.7} />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        title="Menu"
        side="right"
      >
        <div className="flex flex-col h-full justify-between gap-6">
          <div className="space-y-6">
            <Logo showTagline />
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-[15px] font-medium transition-colors",
                      active
                        ? "bg-burgundy-soft text-burgundy"
                        : "text-charcoal hover:bg-beige"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {isAuthenticated && user && (
              <div className="border-t border-border pt-4 space-y-1">
                <p className="px-4 pb-1 text-xs uppercase tracking-[0.14em] text-muted font-medium">
                  My Account
                </p>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-charcoal hover:bg-beige"
                >
                  <LayoutDashboard className="h-4 w-4 text-burgundy" strokeWidth={1.6} />
                  Dashboard
                </Link>
                <Link
                  href="/dashboard/interests"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-charcoal hover:bg-beige"
                >
                  <Heart className="h-4 w-4 text-burgundy" strokeWidth={1.6} />
                  Interests
                </Link>
                <Link
                  href="/dashboard/messages"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-charcoal hover:bg-beige"
                >
                  <span className="flex items-center gap-3">
                    <MessageSquare className="h-4 w-4 text-burgundy" strokeWidth={1.6} />
                    Messages
                  </span>
                  {unreadMessageCount > 0 && (
                    <span className="rounded-full bg-burgundy px-2 py-0.5 text-[11px] text-ivory tabular-nums">
                      {unreadMessageCount}
                    </span>
                  )}
                </Link>
                <Link
                  href="/dashboard/profile/edit"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-charcoal hover:bg-beige"
                >
                  <UserPen className="h-4 w-4 text-burgundy" strokeWidth={1.6} />
                  Edit Profile
                </Link>
              </div>
            )}
          </div>

          <div className="border-t border-border pt-5 space-y-2.5">
            {isAuthenticated && user ? (
              <Button
                variant="outline"
                fullWidth
                onClick={() => {
                  setMobileOpen(false);
                  logout();
                }}
              >
                <LogOut className="h-4 w-4" strokeWidth={1.6} />
                Sign Out
              </Button>
            ) : (
              <>
                <Link href="/register" onClick={() => setMobileOpen(false)} className="block">
                  <Button variant="primary" fullWidth>
                    Register / Get Started
                  </Button>
                </Link>
                <Link href="/login" onClick={() => setMobileOpen(false)} className="block">
                  <Button variant="outline" fullWidth>
                    Login
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </Drawer>
    </>
  );
}
