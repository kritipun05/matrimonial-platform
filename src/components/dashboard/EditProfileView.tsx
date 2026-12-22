"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Save, ShieldCheck, Lock } from "lucide-react";
import { useApp } from "@/context/AppProvider";
import {
  DIET_OPTIONS,
  EDUCATION_OPTIONS,
  LOCATION_OPTIONS,
  MARITAL_STATUS_OPTIONS,
  PROFESSION_OPTIONS,
  RELIGION_OPTIONS,
  SMOKING_DRINKING_OPTIONS,
} from "@/lib/config";
import type {
  FamilyBackground,
  LifestylePreferences,
  MaritalStatus,
  PhotoPrivacy,
} from "@/lib/types";
import { calculateProfileCompletion, formatHeight } from "@/lib/utils";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Input,
  Select,
  Tabs,
  Textarea,
} from "@/components/ui";

const TABS = [
  { id: "basic", label: "Basic Details" },
  { id: "photos", label: "Photos & Privacy" },
  { id: "career", label: "Education & Career" },
  { id: "family", label: "Family Background" },
  { id: "religion", label: "Religion (Optional)" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "preferences", label: "Partner Preferences" },
];

export function EditProfileView() {
  const searchParams = useSearchParams();
  const { user, updateUser } = useApp();

  const initialTab = searchParams.get("tab");
  const [activeTab, setActiveTab] = React.useState(
    TABS.some((t) => t.id === initialTab) ? (initialTab as string) : "basic"
  );

  // Local editable draft synced from user
  const [fullName, setFullName] = React.useState(user?.fullName ?? "");
  const [location, setLocation] = React.useState(user?.location ?? "");
  const [heightCm, setHeightCm] = React.useState(String(user?.heightCm ?? 175));
  const [maritalStatus, setMaritalStatus] = React.useState<MaritalStatus>(
    user?.maritalStatus ?? "Never Married"
  );
  const [aboutMe, setAboutMe] = React.useState(user?.aboutMe ?? "");

  const [photoPrivacy, setPhotoPrivacy] = React.useState<PhotoPrivacy>(
    user?.photoPrivacy ?? "all"
  );
  const [hideContact, setHideContact] = React.useState(
    user?.hideContactUntilAccepted ?? true
  );

  const [education, setEducation] = React.useState(user?.education ?? "");
  const [institution, setInstitution] = React.useState(user?.institution ?? "");
  const [profession, setProfession] = React.useState(user?.profession ?? "");
  const [company, setCompany] = React.useState(user?.company ?? "");

  const [familyType, setFamilyType] = React.useState<
    FamilyBackground["familyType"]
  >(user?.family?.familyType ?? "Nuclear");
  const [familyValues, setFamilyValues] = React.useState<
    FamilyBackground["familyValues"]
  >(user?.family?.familyValues ?? "Moderate");
  const [fatherOccupation, setFatherOccupation] = React.useState(
    user?.family?.fatherOccupation ?? ""
  );
  const [motherOccupation, setMotherOccupation] = React.useState(
    user?.family?.motherOccupation ?? ""
  );
  const [siblings, setSiblings] = React.useState(user?.family?.siblings ?? "");
  const [hometown, setHometown] = React.useState(user?.family?.hometown ?? "");

  const [religion, setReligion] = React.useState(user?.religion ?? "");
  const [community, setCommunity] = React.useState(user?.community ?? "");
  const [showReligion, setShowReligion] = React.useState(
    user?.showReligion ?? true
  );

  const [diet, setDiet] = React.useState<LifestylePreferences["diet"]>(
    user?.lifestyle?.diet ?? "Vegetarian"
  );
  const [smoking, setSmoking] = React.useState<LifestylePreferences["smoking"]>(
    user?.lifestyle?.smoking ?? "Never"
  );
  const [drinking, setDrinking] = React.useState<
    LifestylePreferences["drinking"]
  >(user?.lifestyle?.drinking ?? "Never");
  const [languages, setLanguages] = React.useState(
    (user?.lifestyle?.languages ?? ["English"]).join(", ")
  );
  const [hobbies, setHobbies] = React.useState(
    (user?.lifestyle?.hobbies ?? []).join(", ")
  );

  const [prefMinAge, setPrefMinAge] = React.useState(
    String(user?.partnerPreferences?.ageRange?.[0] ?? 24)
  );
  const [prefMaxAge, setPrefMaxAge] = React.useState(
    String(user?.partnerPreferences?.ageRange?.[1] ?? 32)
  );
  const [prefSummary, setPrefSummary] = React.useState(
    user?.partnerPreferences?.summary ?? ""
  );

  const { percentage } = calculateProfileCompletion(user);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      fullName: fullName.trim() || user?.fullName,
      location,
      heightCm: Number(heightCm) || 175,
      maritalStatus,
      aboutMe: aboutMe.trim(),
      photoPrivacy,
      hideContactUntilAccepted: hideContact,
      education,
      institution: institution.trim(),
      profession,
      company: company.trim(),
      religion,
      community: community.trim(),
      showReligion,
      family: {
        familyType,
        familyValues,
        fatherOccupation: fatherOccupation.trim(),
        motherOccupation: motherOccupation.trim(),
        siblings: siblings.trim(),
        hometown: hometown.trim(),
      },
      lifestyle: {
        diet,
        smoking,
        drinking,
        languages: languages
          .split(",")
          .map((l) => l.trim())
          .filter(Boolean),
        hobbies: hobbies
          .split(",")
          .map((h) => h.trim())
          .filter(Boolean),
      },
      partnerPreferences: {
        ...user?.partnerPreferences,
        ageRange: [Number(prefMinAge) || 24, Number(prefMaxAge) || 32],
        summary: prefSummary.trim(),
      },
    });
  };

  return (
    <div className="space-y-6">
      <Card variant="luxury" className="p-6 pb-0 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
          <div className="space-y-1">
            <h1 className="font-serif text-3xl font-semibold text-charcoal">
              Edit Profile &amp; Privacy
            </h1>
            <p className="text-sm text-muted">
              Update your details thoughtfully—changes recalculate your match
              compatibility immediately.
            </p>
          </div>
          <Badge variant="gold" size="md" className="tabular-nums">
            {percentage}% Complete
          </Badge>
        </div>

        <Tabs
          layoutId="edit-profile-tabs"
          activeTab={activeTab}
          onChange={setActiveTab}
          tabs={TABS}
        />
      </Card>

      <form onSubmit={handleSave}>
        <Card className="p-6 sm:p-8 space-y-6">
          {activeTab === "basic" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <Select
                  label="Current Location"
                  value={location || "Any"}
                  onChange={(e) =>
                    setLocation(e.target.value === "Any" ? "" : e.target.value)
                  }
                  options={LOCATION_OPTIONS}
                />
                <Select
                  label="Height"
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  options={Array.from({ length: 41 }, (_, i) => {
                    const cm = 150 + i;
                    return {
                      label: `${formatHeight(cm)} (${cm} cm)`,
                      value: String(cm),
                    };
                  })}
                />
                <Select
                  label="Marital Status"
                  value={maritalStatus}
                  onChange={(e) =>
                    setMaritalStatus(e.target.value as MaritalStatus)
                  }
                  options={MARITAL_STATUS_OPTIONS.filter((o) => o !== "Any")}
                />
              </div>
              <Textarea
                label="About Me"
                value={aboutMe}
                onChange={(e) => setAboutMe(e.target.value)}
                placeholder="Share a warm, authentic reflection on your values, interests, and vision of partnership…"
                helperText="Aim for at least 40 characters to boost your completion score."
                rows={5}
              />
            </div>
          )}

          {activeTab === "photos" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 rounded-2xl bg-beige/55 border border-border p-5">
                <Avatar
                  src={user?.photoUrl}
                  name={user?.fullName ?? "Member"}
                  size="xl"
                  ring
                />
                <div className="space-y-1.5">
                  <h3 className="font-serif text-lg font-semibold text-charcoal">
                    Primary Portrait
                  </h3>
                  <p className="text-xs text-muted max-w-md leading-relaxed">
                    In this interactive frontend preview, photo uploads are
                    simulated. Choose your privacy visibility rules below.
                  </p>
                  <Badge variant="verified">
                    <ShieldCheck className="h-3.5 w-3.5 text-gold-dark" />
                    Screening Active
                  </Badge>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium text-charcoal">
                  Who can view your photographs?
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {(
                    [
                      {
                        id: "all",
                        title: "All Verified Members",
                        desc: "Recommended for faster quality introductions.",
                      },
                      {
                        id: "matches",
                        title: "Mutual Matches Only",
                        desc: "Visible once interest is mutually accepted.",
                      },
                      {
                        id: "request",
                        title: "On Private Request",
                        desc: "Blurred until you explicitly grant access.",
                      },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPhotoPrivacy(opt.id)}
                      className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                        photoPrivacy === opt.id
                          ? "border-burgundy bg-burgundy-soft/65 ring-1 ring-burgundy/15"
                          : "border-border bg-ivory hover:border-gold"
                      }`}
                    >
                      <p className="text-sm font-semibold text-charcoal">
                        {opt.title}
                      </p>
                      <p className="mt-1 text-xs text-muted leading-snug">
                        {opt.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-start gap-3 rounded-xl border border-border bg-beige/45 p-4 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={hideContact}
                  onChange={(e) => setHideContact(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded accent-burgundy cursor-pointer"
                />
                <div>
                  <span className="flex items-center gap-1.5 text-sm font-medium text-charcoal">
                    <Lock className="h-4 w-4 text-gold-dark" strokeWidth={1.6} />
                    Keep phone &amp; email masked until mutual acceptance
                  </span>
                  <p className="text-xs text-muted mt-0.5">
                    Strongly recommended for maximum privacy and family comfort.
                  </p>
                </div>
              </label>
            </div>
          )}

          {activeTab === "career" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Highest Education"
                value={education || "Any"}
                onChange={(e) =>
                  setEducation(e.target.value === "Any" ? "" : e.target.value)
                }
                options={EDUCATION_OPTIONS}
              />
              <Input
                label="Institution / University"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder="e.g. Columbia Business School"
              />
              <Select
                label="Profession"
                value={profession || "Any"}
                onChange={(e) =>
                  setProfession(e.target.value === "Any" ? "" : e.target.value)
                }
                options={PROFESSION_OPTIONS}
              />
              <Input
                label="Company / Organization"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Meridian Wealth"
              />
            </div>
          )}

          {activeTab === "family" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Family Type"
                value={familyType}
                onChange={(e) =>
                  setFamilyType(e.target.value as FamilyBackground["familyType"])
                }
                options={["Nuclear", "Joint", "Extended"]}
              />
              <Select
                label="Family Values"
                value={familyValues}
                onChange={(e) =>
                  setFamilyValues(
                    e.target.value as FamilyBackground["familyValues"]
                  )
                }
                options={["Traditional", "Moderate", "Progressive"]}
              />
              <Input
                label="Father's Occupation"
                value={fatherOccupation}
                onChange={(e) => setFatherOccupation(e.target.value)}
              />
              <Input
                label="Mother's Occupation"
                value={motherOccupation}
                onChange={(e) => setMotherOccupation(e.target.value)}
              />
              <Input
                label="Siblings"
                value={siblings}
                onChange={(e) => setSiblings(e.target.value)}
              />
              <Input
                label="Ancestral Hometown"
                value={hometown}
                onChange={(e) => setHometown(e.target.value)}
              />
            </div>
          )}

          {activeTab === "religion" && (
            <div className="space-y-5">
              <p className="text-sm text-muted">
                Sharing religion and community heritage is entirely optional and
                can be hidden from public view anytime.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Religion"
                  value={religion || "Any"}
                  onChange={(e) =>
                    setReligion(e.target.value === "Any" ? "" : e.target.value)
                  }
                  options={RELIGION_OPTIONS}
                />
                <Input
                  label="Community / Heritage (Optional)"
                  value={community}
                  onChange={(e) => setCommunity(e.target.value)}
                />
              </div>
              <label className="inline-flex items-center gap-2.5 text-sm text-charcoal cursor-pointer">
                <input
                  type="checkbox"
                  checked={showReligion}
                  onChange={(e) => setShowReligion(e.target.checked)}
                  className="h-4 w-4 rounded accent-burgundy cursor-pointer"
                />
                Display religion &amp; community on my profile
              </label>
            </div>
          )}

          {activeTab === "lifestyle" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Select
                  label="Diet"
                  value={diet}
                  onChange={(e) =>
                    setDiet(e.target.value as LifestylePreferences["diet"])
                  }
                  options={DIET_OPTIONS.filter((o) => o !== "Any")}
                />
                <Select
                  label="Smoking"
                  value={smoking}
                  onChange={(e) =>
                    setSmoking(e.target.value as LifestylePreferences["smoking"])
                  }
                  options={SMOKING_DRINKING_OPTIONS.filter((o) => o !== "Any")}
                />
                <Select
                  label="Drinking"
                  value={drinking}
                  onChange={(e) =>
                    setDrinking(
                      e.target.value as LifestylePreferences["drinking"]
                    )
                  }
                  options={SMOKING_DRINKING_OPTIONS.filter((o) => o !== "Any")}
                />
              </div>
              <Input
                label="Languages Spoken (comma-separated)"
                value={languages}
                onChange={(e) => setLanguages(e.target.value)}
                placeholder="English, Hindi, Gujarati"
              />
              <Input
                label="Hobbies & Interests (comma-separated)"
                value={hobbies}
                onChange={(e) => setHobbies(e.target.value)}
                placeholder="Reading, Tennis, Travel, Classical Music"
              />
            </div>
          )}

          {activeTab === "preferences" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Preferred Minimum Age"
                  type="number"
                  min={18}
                  max={60}
                  value={prefMinAge}
                  onChange={(e) => setPrefMinAge(e.target.value)}
                />
                <Input
                  label="Preferred Maximum Age"
                  type="number"
                  min={18}
                  max={65}
                  value={prefMaxAge}
                  onChange={(e) => setPrefMaxAge(e.target.value)}
                />
              </div>
              <Textarea
                label="Partner Preference Summary"
                value={prefSummary}
                onChange={(e) => setPrefSummary(e.target.value)}
                placeholder="Describe the values, warmth, and qualities you hope to find in a life partner…"
                rows={4}
              />
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
            <Button type="submit" variant="primary" size="lg">
              <Save className="h-4 w-4" strokeWidth={1.7} />
              Save Changes
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
}
