import { Section } from "@/components/layout/Section";
import Image from "next/image";

export function AboutHero() {
  return (
    <Section className="bg-white pt-32 pb-16 lg:pt-48 lg:pb-24">
      <div className="flex flex-col gap-16 lg:gap-24">
        
        {/* Typographic Introduction */}
        <div className="lg:w-3/4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground leading-[1.1] mb-8">
            It began with a simple belief.
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed">
            Moko Minds is a learning support company. Born from the journey of The Bright Bunch, we complement schools and communities to create meaningful learning experiences that extend beyond academics.
          </p>
        </div>

        {/* Authentic Storytelling Image */}
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[2rem] overflow-hidden bg-muted">
          <Image 
            src="/images/about/image2.jpg" 
            alt="Children engaged in meaningful, holistic learning"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

      </div>
    </Section>
  );
}
