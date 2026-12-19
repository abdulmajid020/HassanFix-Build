import { HeroSlider } from "@/components/home/HeroSlider";
import { ServicesSection } from "@/components/home/ServicesSection";
import { FeaturedProjectsCarousel } from "@/components/home/FeaturedProjectsCarousel";
import { WorkingProcessSection } from "@/components/home/WorkingProcessSection";
import { TalentAndInnovationSection } from "@/components/home/TalentAndInnovationSection";
import { RecentDevelopmentsSection } from "@/components/home/RecentDevelopmentsSection";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <ServicesSection />
      <FeaturedProjectsCarousel />
      <WorkingProcessSection />
      <TalentAndInnovationSection />
      <RecentDevelopmentsSection />
    </>
  );
}
