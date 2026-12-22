"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, ShieldCheck, Lock, Sparkles, ChevronDown } from "lucide-react";
import { RELIGION_OPTIONS, LOCATION_OPTIONS } from "@/lib/config";
import { Button } from "@/components/ui";

const MIN_AGES = Array.from({ length: 28 }, (_, i) => String(20 + i));
const MAX_AGES = Array.from({ length: 33 }, (_, i) => String(22 + i));

export function HeroSection() {
  const router = useRouter();
  const [lookingFor, setLookingFor] = React.useState<"bride" | "groom">("bride");
  const [minAge, setMinAge] = React.useState("24");
  const [maxAge, setMaxAge] = React.useState("32");
  const [religion, setReligion] = React.useState("Any");
  const [location, setLocation] = React.useState("Any");
  const [imgError, setImgError] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const min = Math.min(Number(minAge), Number(maxAge));
    const max = Math.max(Number(minAge), Number(maxAge));
    const params = new URLSearchParams({
      lookingFor,
      minAge: String(min),
      maxAge: String(max),
    });
    if (religion !== "Any") params.set("religion", religion);
    if (location !== "Any") params.set("location", location);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <section className="relative flex min-h-[92vh] lg:min-h-[860px] flex-col justify-end overflow-hidden bg-burgundy-dark pt-28 pb-12 sm:pb-16 lg:pb-20">
      {/* Background Editorial Photography */}
      {!imgError ? (
        <img
          src="/images/hero/couple-hero.jpg"
          alt="Happy couple smiling together at golden hour"
          onError={() => setImgError(true)}
          className="absolute inset-0 h-full w-full object-cover object-[center_22%] scale-[1.01]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(214,180,119,0.28),transparent_55%),linear-gradient(135deg,#3f101f_0%,#781F3A_52%,#541528_100%)]"
        />
      )}

      {/* Tasteful Luxury Scrim for crisp contrast on headline & nav */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#240a13]/88 via-[#340f1b]/65 to-[#240a13]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#240a13]/85 via-transparent to-[#240a13]/45"
      />

      {/* Subtle gold architectural frame accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute inset-x-10 top-24 bottom-10 rounded-3xl border border-gold/18"
      />

      <div className="container-luxury relative z-10 w-full">
        {/* Hero Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl space-y-5 mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-ivory/10 px-4 py-1.5 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-gold-light" strokeWidth={1.6} />
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-light">
              Private &amp; Curated Matchmaking
            </span>
          </div>

          <h1 className="font-serif text-[clamp(2.5rem,5.4vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ivory">
            Your Forever Story{" "}
            <span className="italic font-medium text-gold-light">
              Begins Here.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-ivory/88 leading-relaxed max-w-xl font-normal">
            Discover meaningful connections and find someone who shares your
            dreams, values, and vision of life.
          </p>
        </motion.div>

        {/* Prominent Search Panel */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl sm:rounded-3xl bg-ivory/96 backdrop-blur-md border border-gold/55 p-4 sm:p-5 lg:p-6 shadow-[0_24px_60px_-15px_rgba(20,6,12,0.45)]"
          aria-label="Search life partner profiles"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 lg:gap-4 items-end">
            {/* I'm looking for */}
            <div className="lg:col-span-2 space-y-1.5">
              <label
                htmlFor="hero-looking-for"
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-dark"
              >
                I&apos;m looking for
              </label>
              <div className="relative">
                <select
                  id="hero-looking-for"
                  value={lookingFor}
                  onChange={(e) =>
                    setLookingFor(e.target.value as "bride" | "groom")
                  }
                  className="h-12 w-full appearance-none rounded-xl border border-border bg-beige/45 pl-3.5 pr-9 text-sm font-medium text-charcoal transition-colors focus:border-burgundy focus:bg-surface focus:outline-none cursor-pointer"
                >
                  <option value="bride">Bride</option>
                  <option value="groom">Groom</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted"
                  strokeWidth={1.6}
                />
              </div>
            </div>

            {/* Age Range */}
            <div className="lg:col-span-3 space-y-1.5">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-dark">
                Age range
              </span>
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                <div className="relative">
                  <select
                    aria-label="Minimum age"
                    value={minAge}
                    onChange={(e) => setMinAge(e.target.value)}
                    className="h-12 w-full appearance-none rounded-xl border border-border bg-beige/45 pl-3 pr-7 text-sm font-medium text-charcoal tabular-nums transition-colors focus:border-burgundy focus:bg-surface focus:outline-none cursor-pointer"
                  >
                    {MIN_AGES.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted"
                    strokeWidth={1.6}
                  />
                </div>
                <span className="text-xs font-medium text-muted">to</span>
                <div className="relative">
                  <select
                    aria-label="Maximum age"
                    value={maxAge}
                    onChange={(e) => setMaxAge(e.target.value)}
                    className="h-12 w-full appearance-none rounded-xl border border-border bg-beige/45 pl-3 pr-7 text-sm font-medium text-charcoal tabular-nums transition-colors focus:border-burgundy focus:bg-surface focus:outline-none cursor-pointer"
                  >
                    {MAX_AGES.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted"
                    strokeWidth={1.6}
                  />
                </div>
              </div>
            </div>

            {/* Religion / Community */}
            <div className="lg:col-span-2 space-y-1.5">
              <label
                htmlFor="hero-religion"
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-dark"
              >
                Religion / Community
              </label>
              <div className="relative">
                <select
                  id="hero-religion"
                  value={religion}
                  onChange={(e) => setReligion(e.target.value)}
                  className="h-12 w-full appearance-none rounded-xl border border-border bg-beige/45 pl-3.5 pr-9 text-sm font-medium text-charcoal transition-colors focus:border-burgundy focus:bg-surface focus:outline-none cursor-pointer"
                >
                  {RELIGION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted"
                  strokeWidth={1.6}
                />
              </div>
            </div>

            {/* Location */}
            <div className="lg:col-span-3 space-y-1.5">
              <label
                htmlFor="hero-location"
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-dark"
              >
                Location
              </label>
              <div className="relative">
                <select
                  id="hero-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="h-12 w-full appearance-none rounded-xl border border-border bg-beige/45 pl-3.5 pr-9 text-sm font-medium text-charcoal transition-colors focus:border-burgundy focus:bg-surface focus:outline-none cursor-pointer"
                >
                  {LOCATION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted"
                  strokeWidth={1.6}
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="sm:col-span-2 lg:col-span-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                className="h-12 px-5 rounded-xl"
              >
                <Search className="h-4 w-4" strokeWidth={1.9} />
                Search Profiles
              </Button>
            </div>
          </div>
        </motion.form>

        {/* Subtle Hero Trust Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2.5 text-xs sm:text-[13px] text-ivory/85"
        >
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-gold-light" strokeWidth={1.6} />
            100% Screened &amp; Verified Profiles
          </span>
          <span className="inline-flex items-center gap-2">
            <Lock className="h-4 w-4 text-gold-light" strokeWidth={1.6} />
            Discreet Privacy &amp; Contact Protection
          </span>
          <span className="inline-flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-gold-light" strokeWidth={1.6} />
            Trusted by Families Worldwide
          </span>
        </motion.div>
      </div>
    </section>
  );
}
