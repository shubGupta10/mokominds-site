import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Star } from "lucide-react";

const MOCK_TESTIMONIALS = [
  {
    id: "1",
    quote: "Moko Minds has completely transformed how our students engage with learning. The workshops are practical, interactive, and leave a lasting impact.",
    author: "Priya Sharma",
    designation: "Principal",
    school: "Green Valley Public School",
    rating: 5,
  },
  {
    id: "2",
    quote: "The experiential approach integrated flawlessly into our curriculum. It was exactly the catalyst for creative problem solving we needed.",
    author: "Sanjay Gupta",
    designation: "Head of Curriculum",
    school: "Oakridge International",
    rating: 5,
  },
  {
    id: "3",
    quote: "A true partnership. They listened to our school's unique needs and delivered a child-centered program that empowered our teachers to succeed.",
    author: "Vikram Reddy",
    designation: "Headmaster",
    school: "Wellington Heights",
    rating: 5,
  }
];

export function TestimonialsSection() {
  return (
    <Section className="bg-white" id="testimonials">
      <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-24">
        <SectionHeader 
          title="What Schools Are Saying"
          description="Hear from the educational leaders who have partnered with us to build transformative learning environments."
        />
      </div>

      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {MOCK_TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="flex flex-col border-t border-border pt-8 group cursor-default transition-all duration-300 ease-out hover:border-primary/30 motion-safe:hover:-translate-y-0.5">
              
              {/* 5 Stars */}
              <div className="flex gap-1 mb-6 text-[#D4AF37]/80 group-hover:text-[#D4AF37] transition-colors">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              
              {/* The Quote */}
              <blockquote className="text-xl font-medium text-foreground leading-relaxed mb-8 border-l-4 border-secondary pl-6">
                "{testimonial.quote}"
              </blockquote>
              
              {/* Author Info */}
              <div className="flex flex-col mt-auto">
                <span className="text-base font-bold text-foreground">
                  {testimonial.author}
                </span>
                <span className="text-muted-foreground text-sm mt-1">
                  {testimonial.designation}, {testimonial.school}
                </span>
              </div>

            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
