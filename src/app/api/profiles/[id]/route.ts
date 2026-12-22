import { NextResponse } from "next/server";
import { profileService } from "@/lib/services/profileService";
import { calculateCompatibility } from "@/lib/utils";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const profile = profileService.getById(id);

  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  return NextResponse.json({
    profile: {
      ...profile,
      religion: profile.showReligion ? profile.religion : undefined,
      community: profile.showReligion ? profile.community : undefined,
      contactMasked: true,
      compatibilityScore: calculateCompatibility(null, profile),
    },
  });
}
