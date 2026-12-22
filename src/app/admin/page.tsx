import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { AdminConsole } from "@/components/admin/AdminConsole";

export const metadata: Metadata = {
  title: "Trust & Safety Console",
  description:
    "Operations console for profile verification, safety reports, and concierge inquiries.",
};

export default function AdminPage() {
  return (
    <PageShell>
      <AdminConsole />
    </PageShell>
  );
}
