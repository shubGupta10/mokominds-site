import { Section } from "@/components/layout/Section";

export function MissionVision() {
  return (
    <Section className="bg-muted/30 py-24 lg:py-32" id="mission-vision">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Mission */}
        <div className="flex flex-col">
          <div className="mb-8">
            <h2 className="text-lg font-bold tracking-widest uppercase text-muted-foreground">
              Our Mission
            </h2>
          </div>
          <p className="text-3xl lg:text-4xl font-medium text-foreground leading-[1.3] tracking-tight">
            To nurture curiosity and help children grow through meaningful, engaging learning experiences.
          </p>
        </div>

        {/* Vision */}
        <div className="flex flex-col">
          <div className="mb-8">
            <h2 className="text-lg font-bold tracking-widest uppercase text-muted-foreground">
              Our Vision
            </h2>
          </div>
          <p className="text-3xl lg:text-4xl font-medium leading-[1.3] tracking-tight text-muted-foreground">
            To create environments where confident, compassionate, and curious children can thrive.
          </p>
        </div>

      </div>
    </Section>
  );
}
