import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ProgramsCta() {
  return (
    <Section className="bg-primary/5 py-24 lg:py-32" id="partner-with-us">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6">
        
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-[1.1] tracking-tight mb-8">
          Work With Moko Minds
        </h2>
        
        <div className="flex flex-col gap-6 text-xl lg:text-2xl text-muted-foreground leading-relaxed mb-12 max-w-3xl mx-auto">
          <p>
            We collaborate with schools, educational institutions, community organizations, and parents to create enriching learning experiences that go beyond traditional education.
          </p>
          <p>
            Whether you are looking for a structured holistic development program, after-school enrichment activities, nature-based learning, workshops, or seasonal camps, we would love to work with you.
          </p>
        </div>
        
        <div className="flex justify-center">
          <Link href="/contact" tabIndex={-1}>
            <Button size="lg" className="h-14 px-10 text-base font-bold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group">
              Let's Connect
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

      </div>
    </Section>
  );
}
