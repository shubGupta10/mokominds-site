"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/ui/FadeIn";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section className="flex-1 flex items-center justify-center min-h-[60vh] bg-background">
      <Container>
        <FadeIn className="flex flex-col items-center text-center max-w-2xl mx-auto py-12 lg:py-24">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-8 shadow-sm">
            <AlertTriangle className="w-10 h-10 text-accent opacity-80" />
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
            Oops! Something went wrong.
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl mx-auto">
            We hit a small snag in our learning journey. Our team has been notified, but let's try refreshing to see if that clears it up!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
            <Button 
              size="lg" 
              onClick={() => reset()}
              className="w-full sm:w-auto font-bold px-10 h-14 text-base flex items-center gap-2"
            >
              <RefreshCcw className="w-5 h-5" />
              Try Again
            </Button>
            <Link href="/" tabIndex={-1}>
              <Button size="lg" variant="outline" className="w-full sm:w-auto font-bold px-10 h-14 text-base">
                Return Home
              </Button>
            </Link>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
