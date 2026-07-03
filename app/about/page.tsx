import { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { MissionVision } from "@/components/about/MissionVision";
import { EducationalApproach } from "@/components/about/EducationalApproach";
import { Team } from "@/components/about/Team";
import { ProgramsCta } from "@/components/programs/ProgramsCta";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Moko Minds, our mission to nurture lifelong learners, our unique educational approach, and the team behind our holistic programs.",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <AboutHero />
      <MissionVision />
      <EducationalApproach />
      <Team />
      <ProgramsCta />
    </div>
  );
}
