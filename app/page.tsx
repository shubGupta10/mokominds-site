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
import { EventPopup } from "@/components/events/EventPopup";
import { FeaturedEvent } from "@/components/events/FeaturedEvent";
import { currentTime, getFeaturedEvent } from "@/lib/event-utils";

// Re-render at most every 5 minutes so cached pages stop promoting an event soon
// after it expires (the client also re-checks the time on its own).
export const revalidate = 300;

export const metadata: Metadata = {
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function Home() {
  const now = currentTime();
  const featured = getFeaturedEvent(now);

  return (
    <main className="flex flex-1 flex-col min-h-screen">
      <Hero announcement={featured ? <FeaturedEvent event={featured} serverNow={now} /> : undefined} />
      <AboutSection />
      <ProgramsSection />
      <WhyChooseUsSection />
      <ImpactSection />
      <TestimonialsSection />
      <MomentsSection />
      <CtaSection />
      <FaqSection />
      {featured && <EventPopup event={featured} serverNow={now} />}
    </main>
  );
}
