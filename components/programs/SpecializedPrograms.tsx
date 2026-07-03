import { Section } from "@/components/layout/Section";
import { ArrowRight, Leaf, Sun, Compass } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const ENRICHMENT_OFFERINGS = [
  "Young Leaders Club",
  "Storytelling & Communication",
  "Creativity & Innovation Labs",
  "Nature Club",
  "Practical, Hands-on Learning",
  "Confidence Building Activities",
  "Seasonal Hobby Workshops",
  "Public Speaking & Personality Development",
  "Project Exploration Clubs",
];

const NATURE_PROGRAMS = [
  "Nature Walks",
  "Eco Exploration Activities",
  "Farm Visits",
  "Gardening Projects",
  "Sustainability Workshops",
  "Outdoor Learning Experiences",
  "Community Nature Projects",
  "Environmental Awareness Campaigns",
];

const CAMPS = [
  "Summer Camps",
  "Winter Camps",
  "Festival Camps",
  "Theme-Based Holiday Experiences",
  "Nature Camps",
  "Leadership Camps",
  "Skill Development Camps",
];

export function SpecializedPrograms() {
  return (
    <Section className="bg-background" id="specialized-programs">
      <div className="flex flex-col gap-24 lg:gap-32">
        
        {/* After-School Enrichment Programs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-lg">
            <Image 
              src="/images/gallery/image9.jpg" 
              alt="After-School Enrichment Sessions"
              fill
              sizes="(max-width: 1200px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-sm">
              <Compass className="w-8 h-8 text-accent" />
            </div>
          </div>
          <div className="order-1 lg:order-2 flex flex-col gap-8 lg:pl-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">
                After-School Enrichment Sessions
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Meaningful learning experiences that extend beyond school hours and encourage children to explore their interests, build confidence, and discover new strengths.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-foreground mb-4 uppercase tracking-wider text-sm">Offerings</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                {ENRICHMENT_OFFERINGS.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <ArrowRight className="w-4 h-4 text-primary mt-1 shrink-0" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Nature & Outdoor Learning */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="flex flex-col gap-8 lg:pr-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">
                Nature & Outdoor Learning
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                We believe that some of the most powerful learning happens outside the classroom. Our nature-based experiences encourage curiosity, environmental awareness, problem-solving, and a deeper connection with the world around us.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-foreground mb-4 uppercase tracking-wider text-sm">Programs Include</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                {NATURE_PROGRAMS.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <ArrowRight className="w-4 h-4 text-secondary mt-1 shrink-0" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-lg">
            <Image 
              src="/images/gallery/image10.jpg" 
              alt="Nature & Outdoor Learning"
              fill
              sizes="(max-width: 1200px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-sm">
              <Leaf className="w-8 h-8 text-secondary" />
            </div>
          </div>
        </div>

        {/* Seasonal Camps - Typographic Break (No Image) */}
        <div className="bg-warm-cream/30 rounded-3xl p-12 lg:p-20 text-center max-w-5xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="bg-white p-4 rounded-2xl shadow-sm">
              <Sun className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">
            Seasonal Camps
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-12">
            Our camps combine learning, creativity, exploration, and fun in carefully designed experiences that help children build friendships, confidence, and new skills.
          </p>
          
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {CAMPS.map((item, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-primary font-bold">·</span>
                <span className="text-foreground font-medium text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </Section>
  );
}
