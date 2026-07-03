import { Section } from "@/components/layout/Section";
import Image from "next/image";

const APPROACHES = [
  "Active participation",
  "Hands-on experiences",
  "Reflection",
  "Collaboration",
  "Inquiry",
  "Meaningful projects",
  "Real-world application"
];

export function EducationalApproach() {
  return (
    <Section className="bg-white py-24 lg:py-32" id="approach">
      <div className="w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Header & Image */}
          <div className="flex flex-col">
            <div className="mb-12">
              <h2 className="text-lg font-bold tracking-widest uppercase text-muted-foreground mb-8">
                Educational Approach
              </h2>
              <h3 className="text-4xl md:text-5xl font-medium tracking-tight text-foreground leading-[1.1]">
                Children learn by engaging deeply with the world around them.
              </h3>
            </div>
            
            <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden bg-muted mt-auto">
              <Image 
                src="/images/about/image1.jpg" 
                alt="Children engaged in hands-on learning"
                fill
                sizes="(max-width: 1200px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Clean Structural List */}
          <div className="flex flex-col lg:pt-32">
            <ul className="flex flex-col">
              {APPROACHES.map((approach, index) => (
                <li key={index} className="border-t border-border/60 py-6 first:border-t-0 lg:first:border-t">
                  <span className="text-2xl lg:text-3xl font-medium text-foreground tracking-tight">
                    {approach}
                  </span>
                </li>
              ))}
            </ul>
            
            <div className="pt-12 mt-12 border-t border-border">
              <p className="text-2xl font-medium text-foreground leading-relaxed">
                Our goal is to inspire lifelong learners, responsible citizens, and compassionate individuals.
              </p>
            </div>
          </div>

        </div>

      </div>
    </Section>
  );
}
