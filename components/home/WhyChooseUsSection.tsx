import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SectionImage } from "@/components/ui/SectionImage";
import { Sparkles, Compass, Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const BENEFITS = [
  {
    title: "Experiential Learning",
    description: "We seamlessly connect abstract classroom knowledge with practical, hands-on application.",
    Icon: Sparkles,
  },
  {
    title: "Child-Centered",
    description: "Programs thoughtfully designed around the unique developmental pace of every student.",
    Icon: Heart,
  },
  {
    title: "Holistic Growth",
    description: "Nurturing emotional intelligence and creative problem-solving alongside academics.",
    Icon: Compass,
  },
  {
    title: "Heard & Seen",
    description: "We create an environment where every child feels heard, seen, comfortable, and never pressured to learn.",
    Icon: Users,
  }
];

export function WhyChooseUsSection() {
  return (
    <Section className="bg-background" id="why-choose-us">
      <div className="max-w-4xl">
        <SectionHeader 
          label="Why Choose Us"
          title="Why Schools Choose Moko Minds"
          description="We work with educators to create transformative learning experiences that go beyond the textbook."
        />
      </div>

      <div className="mt-16 lg:mt-24 w-full">
        
        {/* Editorial Split */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-16 lg:items-stretch gap-12">
          
          {/* Left: Text Content (~40-45% -> col-span-5) */}
          <div className="w-full lg:col-span-5 flex flex-col justify-center order-2 lg:order-1">
            <h3 className="text-4xl lg:text-5xl font-bold text-foreground leading-[1.1] tracking-tight mb-8">
              Helping children grow through engaging experiences.
            </h3>
            <p className="text-muted-foreground text-lg lg:text-xl leading-relaxed mb-10">
              We believe that learning should be a deeply engaging experience. Through practical, hands-on activities, we help children build confidence, express themselves, connect with others, and grow.
            </p>
            <div>
              <Link href="/about" tabIndex={-1}>
                <Button size="lg" className="font-bold px-8 h-12">
                  Learn About Our Approach
                </Button>
              </Link>
            </div>
          </div>

          {/* Right: Large Photography (~55-60% -> col-span-7) */}
          <div className="w-full lg:col-span-7 order-1 lg:order-2">
            <SectionImage 
              src="/images/home/image8.JPG" 
              alt="Teacher interacting with diverse group of students"
              aspectRatio=""
              className="h-auto lg:h-full"
            />
          </div>

        </div>

        {/* Subtle Horizontal Divider */}
        <hr className="w-full border-t border-border my-16 lg:my-24" />

        {/* 4 Benefits Horizontal Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {BENEFITS.map((benefit, index) => {
            const IconComponent = benefit.Icon;
            
            return (
              <div key={index} className="flex flex-col gap-4 group cursor-default">
                <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-secondary text-secondary-foreground shadow-sm transition-all duration-300 ease-out motion-safe:group-hover:scale-[1.02] group-hover:shadow-md">
                  <IconComponent className="w-6 h-6 transition-transform duration-300 ease-out" strokeWidth={1.5} />
                </div>
                <h4 className="text-xl font-bold text-foreground mt-2">
                  {benefit.title}
                </h4>
                <p className="text-muted-foreground text-base leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </Section>
  );
}
