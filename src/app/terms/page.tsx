import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { Badge, Card } from "@/components/ui";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Community standards, eligibility, membership terms, and mutual respect pledge for Aurelia Matrimony.",
};

const CLAUSES = [
  {
    title: "1. Eligibility & Sincere Intent",
    body: "Membership on Aurelia Matrimony is reserved for legally eligible adults (18 years or older) genuinely seeking a life partner for marriage. Parents, siblings, or authorized family members may assist in managing a profile with the individual's full knowledge and consent.",
  },
  {
    title: "2. Authenticity of Information",
    body: "Members agree to provide accurate, truthful details regarding identity, age, education, profession, and marital status. Misrepresentation, impersonation, or unauthorized use of another person's photographs will result in immediate suspension.",
  },
  {
    title: "3. Respectful Conduct Pledge",
    body: "Every interaction must remain courteous, dignified, and respectful. Harassment, unsolicited commercial messages, inappropriate content, or attempts to circumvent privacy controls are strictly prohibited.",
  },
  {
    title: "4. Memberships & Renewals",
    body: "Free, Premium, and Elite memberships include the features published on our Membership Plans page. Paid plans may be paused or cancelled prior to renewal with no hidden fees. Bespoke concierge engagements are governed by their individual advisory agreement.",
  },
  {
    title: "5. Verification & Limitation of Liability",
    body: "While Aurelia conducts diligent screening and verification checks, members and families are always encouraged to exercise thoughtful personal judgment and independent due diligence before entering into marriage commitments.",
  },
  {
    title: "6. Updates to These Terms",
    body: "We may periodically refine these Terms & Conditions to strengthen privacy and community safety. Material updates will be communicated clearly through your account notifications.",
  },
];

export default function TermsPage() {
  return (
    <PageShell>
      <div className="bg-ivory">
        <section className="border-b border-border bg-beige/60 py-14 md:py-18">
          <div className="container-luxury max-w-3xl text-center space-y-4">
            <Badge variant="gold">Effective December 2026</Badge>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.25rem)] font-semibold text-charcoal">
              Terms &amp; Conditions
            </h1>
            <p className="text-[15px] text-muted leading-relaxed">
              Clear community standards designed to keep {SITE_CONFIG.fullName}{" "}
              safe, sincere, and worthy of your family&apos;s trust.
            </p>
          </div>
        </section>

        <section className="container-luxury py-12 md:py-16 max-w-3xl">
          <Card className="p-7 sm:p-10 space-y-8">
            {CLAUSES.map((clause) => (
              <div key={clause.title} className="space-y-2.5">
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal">
                  {clause.title}
                </h2>
                <p className="text-sm sm:text-[15px] text-muted leading-[1.8]">
                  {clause.body}
                </p>
              </div>
            ))}

            <div className="pt-6 border-t border-border text-sm text-muted">
              For clarification or safety reports, please visit our{" "}
              <Link
                href="/contact"
                className="text-burgundy font-medium underline underline-offset-2"
              >
                Contact Concierge
              </Link>{" "}
              page or review our{" "}
              <Link
                href="/privacy"
                className="text-burgundy font-medium underline underline-offset-2"
              >
                Privacy Policy
              </Link>
              .
            </div>
          </Card>
        </section>
      </div>
    </PageShell>
  );
}
