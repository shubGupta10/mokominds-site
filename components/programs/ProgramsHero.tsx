import { Section } from "@/components/layout/Section";
import Image from "next/image";

export function ProgramsHero() {
  return (
    <Section className="bg-background pt-24 pb-16 lg:pt-32 lg:pb-24" id="programs-hero">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="flex flex-col gap-6 lg:pr-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
            Learning Experiences for Schools
          </h1>
          <div className="flex flex-col gap-4">
            <p className="text-xl md:text-2xl font-medium text-foreground leading-relaxed">
              Moko Minds collaborates with schools to integrate holistic development into everyday learning.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Our sessions are designed to complement academic learning. Through hands-on, practical experiences, we help children build confidence, connect with others, and grow beyond the classroom.
            </p>
          </div>
        </div>
        
        <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-lg bg-muted">
          <Image 
            src="/images/gallery/image4.jpg" 
            alt="Children actively participating and collaborating in an experiential learning program"
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </Section>
  );
}
