import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";
import { SectionImage } from "@/components/ui/SectionImage";

const PROGRAMS = [
  {
    title: "Creative Thinking",
    description: "Encouraging students to explore new ideas and build confidence.",
    image: "/images/home/image4.jpg"
  },
  {
    title: "Leadership Skills",
    description: "Fostering empathy, teamwork, and strong decision-making skills.",
    image: "/images/home/image5.jpg"
  },
  {
    title: "Communication",
    description: "Developing strong verbal communication and active listening.",
    image: "/images/home/image6.jpg"
  },
  {
    title: "Experiential Learning",
    description: "Providing hands-on, practical activities for real-world learning.",
    image: "/images/home/image7.jpg"
  }
];

export function ProgramsSection() {
  return (
    <Section className="bg-background" id="programs">
      <FadeIn delay={0.1}>
        <SectionHeader 
          label="Programs"
          title="Our Learning Programs"
          description="We work with schools through engaging programmes that help children grow beyond the classroom."
        />
      </FadeIn>

      <div className="bg-muted text-foreground rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-border mt-12 lg:mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {PROGRAMS.map((program, index) => (
            <FadeIn key={index} delay={0.1 + (index * 0.05)}>
              <Link 
                href="/programs"
                className="flex flex-col group cursor-pointer h-full"
              >
                <SectionImage 
                  src={program.image}
                  alt={program.title}
                  aspectRatio="aspect-[4/5]"
                  className="rounded-2xl mb-5 group-hover:shadow-md motion-safe:group-hover:-translate-y-0.5 transition-all duration-300 ease-out"
                />
                
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {program.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {program.description}
                </p>
                
                <div className="mt-auto font-medium text-primary text-sm inline-flex items-center gap-1.5 transition-colors duration-300 group-hover:text-secondary">
                  Learn More <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  );
}
