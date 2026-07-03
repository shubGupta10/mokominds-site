import { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { Hero } from "@/components/home/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { ImpactSection } from "@/components/home/ImpactSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { MomentsSection } from "@/components/home/MomentsSection";
import { CtaSection } from "@/components/home/CtaSection";
import { FaqSection } from "@/components/home/FaqSection";

export const metadata: Metadata = {
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function Home() {
  return (
    <main className="flex flex-1 flex-col min-h-screen">
      <Hero />
      <AboutSection />
      <ProgramsSection />
      <WhyChooseUsSection />
      <ImpactSection />
      <TestimonialsSection />
      <MomentsSection />
      <CtaSection />
      <FaqSection />
    </main>
  );
}
