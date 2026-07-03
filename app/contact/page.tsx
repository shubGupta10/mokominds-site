import { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactLayout } from "@/components/contact/ContactLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Partner with Moko Minds to create enriching learning experiences for children.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <ContactHero />
      <ContactLayout />
    </div>
  );
}
