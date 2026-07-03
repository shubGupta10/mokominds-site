import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const MOCK_MOMENTS = [
  {
    id: "moment-1",
    image: "/images/gallery/image1.jpg",
    alt: "Teacher leading an interactive collaborative workshop with young students",
    colSpan: "lg:col-span-8",
    aspect: "aspect-[4/3] lg:aspect-[16/9]"
  },
  {
    id: "moment-2",
    image: "/images/gallery/image2.jpg",
    alt: "Young students actively learning in a modern classroom setting",
    colSpan: "lg:col-span-4",
    aspect: "aspect-[4/3] lg:aspect-square md:aspect-square"
  },
  {
    id: "moment-3",
    image: "/images/gallery/image3.jpg",
    alt: "Student focused on writing in their notebook during a lesson",
    colSpan: "lg:col-span-4",
    aspect: "aspect-[4/3] lg:aspect-square md:aspect-square"
  },
  {
    id: "moment-4",
    image: "/images/gallery/image4.jpg",
    alt: "Children reading and collaborating together",
    colSpan: "lg:col-span-4",
    aspect: "aspect-[4/3] lg:aspect-square md:aspect-square"
  },
  {
    id: "moment-5",
    image: "/images/gallery/image5.jpg",
    alt: "Group of students working collaboratively on a STEM project",
    colSpan: "lg:col-span-4",
    aspect: "aspect-[4/3] lg:aspect-square md:aspect-square"
  },
  {
    id: "moment-6",
    image: "/images/gallery/image6.jpg",
    alt: "Students working together in an engaging educational environment",
    colSpan: "lg:col-span-4",
    aspect: "aspect-[4/3] lg:aspect-square md:aspect-square"
  },
  {
    id: "moment-7",
    image: "/images/gallery/image7.jpg",
    alt: "Teacher assisting students with hands-on activities",
    colSpan: "lg:col-span-8",
    aspect: "aspect-[4/3] lg:aspect-[16/9]"
  }
];

export function MomentsSection() {
  return (
    <Section className="bg-background" id="gallery">
      <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-24">
        <SectionHeader 
          label="Moments at Moko Minds"
          title="Learning in Action"
          description="Explore our vibrant learning environments where curiosity meets hands-on discovery."
        />
      </div>

      <div className="w-full">
        
        {/* Editorial Asymmetrical Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-6">
          {MOCK_MOMENTS.map((moment) => (
            <div 
              key={moment.id} 
              className={`w-full overflow-hidden rounded-2xl bg-muted group cursor-pointer ${moment.colSpan} ${moment.aspect}`}
            >
              <img 
                src={moment.image} 
                alt={moment.alt} 
                className="w-full h-full object-cover transition-transform duration-1000 ease-out motion-safe:group-hover:scale-[1.02]"
              />
            </div>
          ))}
        </div>

        {/* Subtle CTA */}
        <div className="mt-16 lg:mt-24 flex justify-center">
          <Link href="/gallery" tabIndex={-1}>
            <Button variant="outline" size="lg" className="group">
              Explore More Moments
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

      </div>
    </Section>
  );
}
