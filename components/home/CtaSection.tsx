import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionImage } from "@/components/ui/SectionImage";

export function CtaSection() {
  return (
    <Section className="bg-white" id="contact">
      <div className="w-full">
        
        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* Left: Emotional Anchor Photography (Slightly heavier visual weight) */}
          <div className="w-full lg:col-span-7 order-2 lg:order-1">
            <SectionImage 
              src="/images/home/image9.JPG" 
              alt="Teacher and young students sharing a joyful moment of discovery in the classroom"
              aspectRatio="aspect-[4/3] sm:aspect-[3/2] lg:aspect-[4/3]"
              className="rounded-3xl bg-muted group"
              imageClassName="transition-transform duration-[2s] ease-out motion-safe:group-hover:scale-[1.02]"
            />
          </div>

          {/* Right: The Final Invitation */}
          <div className="w-full lg:col-span-5 flex flex-col items-start order-1 lg:order-2">
            
            <span className="text-sm font-bold tracking-widest text-secondary uppercase mb-8 block">
              The Next Chapter
            </span>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium text-foreground leading-[1.1] tracking-tight mb-8">
              Let's build the future of learning, together.
            </h2>
            
            <p className="text-xl text-muted-foreground leading-relaxed mb-12 max-w-lg">
              We work with schools to create experiential environments where every child thrives.
            </p>
            
            <Link href="/contact" tabIndex={-1}>
              <Button size="lg" className="h-14 px-10 text-base font-bold shadow-sm hover:shadow-md motion-safe:hover:-translate-y-px transition-all ease-out group">
                Start a Conversation
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>

          </div>

        </div>

      </div>
    </Section>
  );
}
