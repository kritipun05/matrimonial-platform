import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { MembershipExperience } from "@/components/pages/MembershipExperience";

export const metadata: Metadata = {
  title: "Membership Plans",
  description:
    "Explore Free, Premium, and Elite concierge memberships designed around privacy and meaningful introductions.",
};

export default function MembershipPage() {
  return (
    <PageShell>
      <MembershipExperience />
    </PageShell>
  );
}
