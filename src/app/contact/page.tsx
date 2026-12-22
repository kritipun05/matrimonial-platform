import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ContactFormSection } from "@/components/pages/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach Aurelia Matrimony's discreet concierge and member care advisors.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <ContactFormSection />
    </PageShell>
  );
}
