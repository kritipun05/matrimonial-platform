import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Lock } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Badge, Card } from "@/components/ui";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Aurelia Matrimony safeguards your identity, photographs, family information, and private messages.",
};

const SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "When you create an Aurelia profile, you voluntarily provide basic identity details (name, date of birth, phone number, email address), background details (education, profession, location), optional religious or community information, family context, lifestyle preferences, and photographs.",
  },
  {
    title: "2. Photo Visibility Controls",
    body: "You remain in complete command of your photographs. Choose whether images are displayed to all verified members, revealed exclusively after a mutual interest acceptance, or blurred until you explicitly approve a private photo access request.",
  },
  {
    title: "3. Masked Contact Protection",
    body: "Your phone number, email address, and family contact details are never publicly visible. Contact sharing happens only when you choose to exchange details after a mutual match acceptance.",
  },
  {
    title: "4. How We Use Your Data",
    body: "Your information is used solely to verify account authenticity, recommend compatible introductions, deliver polite interest notifications, facilitate private messaging, and safeguard the community against misuse or fraud. We never sell personal member data to third-party advertisers.",
  },
  {
    title: "5. Security & Encryption",
    body: "All communications and profile submissions are safeguarded with industry-standard encryption, strict access controls, and continuous trust & safety monitoring.",
  },
  {
    title: "6. Data Retention & Account Deletion",
    body: "You may edit, hide, pause, or permanently delete your profile at any time through your dashboard or by contacting our concierge team. Deleted accounts are removed from search and discovery immediately.",
  },
];

export default function PrivacyPage() {
  return (
    <PageShell>
      <div className="bg-ivory">
        <section className="border-b border-border bg-beige/60 py-14 md:py-18">
          <div className="container-luxury max-w-3xl text-center space-y-4">
            <Badge variant="verified">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.7} />
              Last Updated: December 2026
            </Badge>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.25rem)] font-semibold text-charcoal">
              Privacy Policy
            </h1>
            <p className="text-[15px] text-muted leading-relaxed">
              Your trust and discretion are the foundation of{" "}
              {SITE_CONFIG.fullName}. Here is how we protect every detail you
              entrust to us.
            </p>
          </div>
        </section>

        <section className="container-luxury py-12 md:py-16 max-w-3xl space-y-6">
          <Card variant="beige" className="p-6 flex items-start gap-4">
            <Lock className="h-5 w-5 text-burgundy shrink-0 mt-0.5" strokeWidth={1.7} />
            <p className="text-sm text-charcoal/85 leading-relaxed">
              <strong>Privacy Promise:</strong> We do not index member profiles
              on public search engines, we never display phone numbers publicly,
              and you may adjust visibility anytime from{" "}
              <Link
                href="/dashboard/profile/edit?tab=photos"
                className="text-burgundy underline underline-offset-2 font-medium"
              >
                Photos &amp; Privacy Settings
              </Link>
              .
            </p>
          </Card>

          <Card className="p-7 sm:p-10 space-y-8">
            {SECTIONS.map((sec) => (
              <div key={sec.title} className="space-y-2.5">
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal">
                  {sec.title}
                </h2>
                <p className="text-sm sm:text-[15px] text-muted leading-[1.8]">
                  {sec.body}
                </p>
              </div>
            ))}

            <div className="pt-6 border-t border-border text-sm text-muted">
              Questions regarding privacy or data requests may be sent
              confidentially to{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-burgundy font-medium underline underline-offset-2"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </div>
          </Card>
        </section>
      </div>
    </PageShell>
  );
}
