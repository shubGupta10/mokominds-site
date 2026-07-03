import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/ui/FadeIn";

export default function NotFound() {
  return (
    <Section className="flex-1 flex items-center justify-center min-h-[60vh] bg-background">
      <Container>
        <FadeIn className="flex flex-col items-center text-center max-w-2xl mx-auto py-12 lg:py-24">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-8 shadow-sm">
            <Compass className="w-10 h-10 text-primary opacity-80" />
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
            Looks like we wandered off the map.
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl mx-auto">
            The page you're looking for doesn't exist or might have been moved. Let's get you back to familiar ground.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
            <Link href="/" tabIndex={-1}>
              <Button size="lg" className="w-full sm:w-auto font-bold px-10 h-14 text-base">
                Return Home
              </Button>
            </Link>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
