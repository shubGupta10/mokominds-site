import { Section } from "@/components/layout/Section";

export function ContactHero() {
  return (
    <Section className="bg-white pt-32 pb-12 lg:pt-40 lg:pb-16">
      <div className="flex flex-col gap-8 lg:w-3/4">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground leading-[1.2]">
          Let's create meaningful learning experiences together.
        </h1>
        
        <p className="text-lg text-muted-foreground leading-relaxed lg:w-4/5">
          Whether you're a parent, educator, or learning centre looking to explore hands-on sessions, workshops, community events, or seasonal camps, we'd love to hear from you.
        </p>
        
      </div>
    </Section>
  );
}
