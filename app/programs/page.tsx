import { Metadata } from "next";
import { ProgramsHero } from "@/components/programs/ProgramsHero";
import { SchoolPartnershipDetails } from "@/components/programs/SchoolPartnershipDetails";
import { SpecializedPrograms } from "@/components/programs/SpecializedPrograms";
import { Workshops } from "@/components/programs/Workshops";
import { ProgramsCta } from "@/components/programs/ProgramsCta";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Programs",
  description: "Explore our holistic learning programs, after-school enrichment, nature-based learning, camps, and workshops designed for students, parents, and educators.",
  alternates: {
    canonical: `${siteConfig.url}/programs`,
  },
};

export default function ProgramsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <ProgramsHero />
      <SchoolPartnershipDetails />
      <SpecializedPrograms />
      <Workshops />
      <ProgramsCta />
    </div>
  );
}
