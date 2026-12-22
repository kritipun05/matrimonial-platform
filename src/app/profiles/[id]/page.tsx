import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profileService } from "@/lib/services/profileService";
import { PageShell } from "@/components/layout/PageShell";
import { ProfileDetailsView } from "@/components/profiles/ProfileDetailsView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const profile = profileService.getById(id);
  if (!profile) {
    return { title: "Profile Not Found" };
  }
  return {
    title: `${profile.name}, ${profile.age} — ${profile.profession}`,
    description: profile.shortIntro,
  };
}

export default async function ProfileDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const profile = profileService.getById(id);

  if (!profile) {
    notFound();
  }

  return (
    <PageShell>
      <ProfileDetailsView profile={profile} />
    </PageShell>
  );
}
