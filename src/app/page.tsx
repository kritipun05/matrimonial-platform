import { PageShell } from "@/components/layout/PageShell";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProfiles } from "@/components/home/FeaturedProfiles";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { SuccessStories } from "@/components/home/SuccessStories";
import { MembershipPlans } from "@/components/home/MembershipPlans";

export default function HomePage() {
  return (
    <PageShell transparentNav>
      <HeroSection />
      <FeaturedProfiles />
      <HowItWorks />
      <WhyChooseUs />
      <SuccessStories />
      <MembershipPlans />
    </PageShell>
  );
}
