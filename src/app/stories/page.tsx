import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { StoriesExperience } from "@/components/pages/StoriesExperience";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Read heartwarming stories from couples and families who found enduring harmony on Aurelia Matrimony.",
};

export default function StoriesPage() {
  return (
    <PageShell>
      <StoriesExperience />
    </PageShell>
  );
}
