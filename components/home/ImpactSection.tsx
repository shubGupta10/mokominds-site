import { Section } from "@/components/layout/Section";

const IMPACT_DATA = [
  { label: "Children Engaged", value: "500+" },
  { label: "Workshops", value: "50+" },
  { label: "Schools Supported", value: "10+" },
  { label: "Camps Facilitated", value: "25+" },
  { label: "Events Hosted", value: "15+" },
  { label: "Learning Hours", value: "10k+" }
];

export function ImpactSection() {
  return (
    <Section className="bg-background py-16 lg:py-24" id="impact">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start max-w-7xl mx-auto">
        
        {/* Left Side: Editorial Header */}
        <div className="w-full lg:w-1/3 lg:sticky lg:top-24">
          <span className="text-xs md:text-sm font-bold tracking-wider uppercase text-primary mb-3 md:mb-4 block">
            Our Impact
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground mb-4 md:mb-6 leading-[1.1]">
            Making a Real Difference
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            We are proud of the positive impact our holistic learning programs have had on students, educators, and communities.
          </p>
        </div>

        {/* Right Side: Ultra-Minimalist Data Grid */}
        <div className="w-full lg:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10 md:gap-x-12 md:gap-y-16 lg:gap-y-20">
          {IMPACT_DATA.map((stat, index) => (
            <div key={index} className="flex flex-col">
              <div className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter text-foreground mb-2 md:mb-3">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm font-medium text-muted-foreground uppercase tracking-widest leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </Section>
  );
}
