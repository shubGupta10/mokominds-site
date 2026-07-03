import { Section } from "@/components/layout/Section";

export function GalleryHero() {
  return (
    <Section className="bg-white pt-32 pb-8 lg:pt-48 lg:pb-16">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-medium tracking-tight text-foreground mb-6">
          The Moko Minds Experience
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
          A visual exploration of how children learn, collaborate, and grow across our programs.
        </p>
      </div>
    </Section>
  );
}
