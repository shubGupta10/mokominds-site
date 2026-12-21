import { Section } from "@/components/layout/Section";

export function ContactHero() {
  return (
    <Section className="bg-background pt-32 pb-8 lg:pt-40 lg:pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <span className="text-sm font-bold tracking-wider uppercase text-foreground">
            Contact Us
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.15]">
            Let&apos;s create meaningful learning experiences together.
          </h1>
        </div>

        <p className="lg:col-span-5 text-base sm:text-lg text-foreground leading-relaxed">
          Whether you&apos;re a parent, educator, or learning centre looking to explore hands-on sessions, workshops, community events, or seasonal camps, we&apos;d love to hear from you.
        </p>
      </div>
    </Section>
  );
}
