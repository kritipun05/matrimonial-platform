import Link from "next/link";
import { ShieldCheck, Lock, Mail, Phone, MapPin } from "lucide-react";
import { FOOTER_LINKS, SITE_CONFIG } from "@/lib/config";
import { Logo } from "./Logo";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    path: "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    path: "M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z",
  },
  {
    label: "X",
    href: "https://x.com",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z",
  },
];

export function Footer() {
  return (
    <footer className="bg-burgundy-dark text-ivory border-t border-gold/30">
      {/* Upper subtle trust strip */}
      <div className="border-b border-ivory/10">
        <div className="container-luxury py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-[13px] text-ivory/85">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-gold shrink-0" strokeWidth={1.6} />
            <span>Every profile is screened by our dedicated Trust &amp; Verification team.</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-gold shrink-0" strokeWidth={1.6} />
            <span>Private contact protection &amp; discreet family-respectful controls.</span>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="container-luxury py-14 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-5">
          <Logo variant="light" showTagline />
          <p className="text-sm text-ivory/75 leading-relaxed max-w-sm">
            {SITE_CONFIG.description}
          </p>
          <div className="space-y-2.5 text-sm text-ivory/80">
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-gold shrink-0" strokeWidth={1.5} />
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="hover:text-gold-light transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-gold shrink-0" strokeWidth={1.5} />
              <span>{SITE_CONFIG.phone}</span>
            </p>
            <p className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" strokeWidth={1.5} />
              <span className="leading-snug">{SITE_CONFIG.address}</span>
            </p>
          </div>
        </div>

        {/* Link Columns */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Platform
          </h3>
          <ul className="space-y-2.5 text-sm">
            {FOOTER_LINKS.company.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-ivory/80 hover:text-gold-light transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Support
          </h3>
          <ul className="space-y-2.5 text-sm">
            {FOOTER_LINKS.support.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-ivory/80 hover:text-gold-light transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm">
            {FOOTER_LINKS.explore.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-ivory/80 hover:text-gold-light transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social & Connect */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Connect
          </h3>
          <p className="text-xs text-ivory/75 leading-relaxed">
            Follow stories of harmony, timeless traditions, and private member gatherings.
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 bg-ivory/5 text-ivory/85 hover:border-gold hover:bg-gold/15 hover:text-gold-light transition-all"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-ivory/10">
        <div className="container-luxury py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/65">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-gold-light transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold-light transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/faq" className="hover:text-gold-light transition-colors">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
