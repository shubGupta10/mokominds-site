import { Metadata } from "next";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { GalleryContent } from "@/components/gallery/GalleryContent";
import { ProgramsCta } from "@/components/programs/ProgramsCta";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A visual exploration of the Moko Minds experience, showcasing our programs, workshops, nature experiences, and community events.",
  alternates: {
    canonical: `${siteConfig.url}/gallery`,
  },
};

export default function GalleryPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <GalleryHero />
      <GalleryContent />
      <ProgramsCta />
    </div>
  );
}
