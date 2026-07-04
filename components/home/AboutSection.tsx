import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/Button";
import { SectionImage } from "@/components/ui/SectionImage";
import Link from "next/link";

export function AboutSection() {
  return (
    <Section className="bg-white" id="about">
      <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-16 lg:items-stretch gap-12">
        
        {/* Left Column: Image */}
        <div className="w-full lg:col-span-5 order-1">
          <SectionImage 
            src="/images/home/image1.jpg"
            alt="Students engaging in experiential learning in a classroom"
            className="aspect-[4/3] lg:aspect-auto h-auto lg:h-full"
          />
        </div>

        {/* Right Column: Content */}
        <div className="w-full lg:col-span-7 order-2 flex flex-col justify-center">
          
          <SectionHeader 
            label="About Moko Minds"
            title="Nurturing Curiosity and Meaningful Learning"
          />

          <div className="space-y-6 text-muted-foreground text-lg leading-relaxed mb-10">
            <p>
              At Moko Minds, we believe that education extends far beyond the four walls of a classroom. Our mission is to work with schools to deliver hands-on, experiential learning programs that nurture holistic development.
            </p>
            <p>
              By blending academic concepts with real-world applications, we help students build emotional intelligence, and creative confidence, preparing them for life.
            </p>
          </div>

          <div>
            <Link href="/contact" tabIndex={-1}>
              <Button size="lg" className="w-full sm:w-auto font-bold px-10 h-14 text-base">
                Partner With Us
              </Button>
            </Link>
          </div>

        </div>

      </div>
    </Section>
  );
}
