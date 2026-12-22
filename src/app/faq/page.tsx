import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { FaqAccordionSection } from "@/components/pages/FaqAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about verification, privacy controls, compatibility matching, and memberships on Aurelia Matrimony.",
};

export default function FaqPage() {
  return (
    <PageShell>
      <FaqAccordionSection />
    </PageShell>
  );
}
