import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import Link from "next/link";
import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** `announcement` renders a featured-event banner under the fixed navbar, above the hero copy. */
export function Hero({ announcement }: { announcement?: ReactNode } = {}) {
  return (
    <section
      className={cn(
        "relative w-full flex flex-col bg-background overflow-hidden",
        // With an announcement the whole hero shifts down by the banner's height (120px on desktop),
        // so its layout stays exactly as designed below the banner.
        announcement ? "lg:h-[calc(100dvh+120px)] lg:max-h-[calc(100vh+120px)]" : "lg:h-[100dvh] lg:max-h-screen",
      )}
    >

      {announcement && (
        <div className="relative z-40 w-full pt-[88px] md:pt-28 lg:absolute lg:inset-x-0 lg:top-0">
          {announcement}
        </div>
      )}

      {/* Top Hero Area (Takes up remaining space) */}
      <div
        className={cn(
          "relative flex-1 w-full flex items-start lg:items-center justify-center pb-16 lg:pb-0",
          announcement ? "pt-10 lg:pt-[184px]" : "pt-32 lg:pt-16",
        )}
      >
        
        {/* Constraint wrapper to stop infinite drifting on ultrawide screens */}
        <div className="absolute inset-0 w-full max-w-[1920px] mx-auto pointer-events-none z-20">
          {/* Left Image Graphic */}
          <div className="hidden lg:flex absolute left-0 lg:left-8 bottom-0 w-[350px] xl:w-[450px] h-[65vh] items-end pointer-events-none">
            <Image 
              src="/hero-image-1.jpg" 
              alt="Left Hero Graphic" 
              fill
              priority
              sizes="(max-width: 1200px) 350px, 450px"
              className="object-contain object-bottom"
            />
          </div>

          {/* Right Image Graphic */}
          <div className="hidden lg:flex absolute right-0 lg:right-8 bottom-0 w-[350px] xl:w-[450px] h-[70vh] items-end pointer-events-none">
            <Image 
              src="/hero-image-2.jpg" 
              alt="Right Hero Graphic" 
              fill
              priority
              sizes="(max-width: 1200px) 350px, 450px"
              className="object-contain object-bottom"
            />
          </div>
        </div>

        {/* Center Content */}
        <Container className="relative z-30 flex flex-col items-center text-center mt-0 lg:-mt-20">
          <div className="max-w-3xl">
            <FadeIn delay={0.05}>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-foreground leading-[1.1] tracking-tighter mb-6">
                Nurturing Young Minds.
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <p className="text-base md:text-lg lg:text-xl text-foreground leading-relaxed mb-10 max-w-xl mx-auto">
                We work with schools to deliver experiential programs that build creativity and confidence in every child.
              </p>
            </FadeIn>
            
            <FadeIn delay={0.15}>
              <div className="flex flex-row items-center justify-center gap-4 lg:gap-6 w-full max-w-md mx-auto lg:max-w-none">
                <Link href="/contact" tabIndex={-1} className="flex-1 lg:flex-initial">
                  <Button size="lg" className="w-full lg:w-auto font-bold px-4 lg:px-10 h-12 lg:h-14 text-sm lg:text-base">
                    Start a Partnership
                  </Button>
                </Link>
                <Link href="/programs" tabIndex={-1} className="flex-1 lg:flex-initial">
                  <Button size="lg" variant="outline" className="w-full lg:w-auto font-bold px-4 lg:px-10 h-12 lg:h-14 text-sm lg:text-base hover:bg-primary hover:text-primary-foreground bg-transparent border-2 border-primary text-primary transition-all duration-300">
                    Explore Programs
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </div>
        </Container>
      </div>

      {/* Bottom Features Area (Anchored to the very bottom of the screen) */}
      <div className="relative w-full z-30 mt-auto flex items-end">
        
        {/* Wavy Divider overlapping the top area */}
        <div className="hidden lg:block absolute top-[-179px] left-0 w-full overflow-hidden leading-none z-10">
          <svg className="relative block w-full h-[180px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,112.75,188,96.53,234.34,83.35,278.43,70.5,321.39,56.44Z" className="fill-warm-cream"></path>
          </svg>
        </div>

        {/* 3 Points Container */}
        <div className="w-full max-w-5xl mx-auto px-4 relative z-30 mt-0 lg:-mt-24 pb-12 lg:pb-0">
          <FadeIn delay={0.2}>
            <div className="bg-background backdrop-blur-md rounded-2xl lg:rounded-t-2xl lg:rounded-b-none shadow-lg p-5 lg:p-6 grid grid-cols-2 gap-y-6 gap-x-4 md:flex md:flex-row md:items-center md:justify-between lg:gap-8 border border-border lg:border-t lg:border-l-0 lg:border-r-0 lg:border-b-0">
              
              {/* Point 1 */}
              <div className="col-span-1 flex flex-col md:flex-row items-center md:items-center gap-3 md:gap-4 w-full md:w-1/3 justify-center md:justify-start group transition-transform duration-300 ease-out cursor-default motion-safe:hover:-translate-y-0.5">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-muted text-foreground flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors duration-300 ease-out shadow-sm">
                  <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="font-bold text-foreground text-sm lg:text-base group-hover:text-secondary transition-colors duration-300">Trusted by Schools</h3>
                  <p className="text-muted-foreground text-xs lg:text-sm">Across India</p>
                </div>
              </div>

              <div className="hidden md:block w-px h-10 bg-gradient-to-b from-transparent via-border to-transparent shrink-0 opacity-70"></div>

              {/* Point 2 */}
              <div className="col-span-1 flex flex-col md:flex-row items-center md:items-center gap-3 md:gap-4 w-full md:w-1/3 justify-center md:justify-start group transition-transform duration-300 ease-out cursor-default motion-safe:hover:-translate-y-0.5">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-muted text-foreground flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors duration-300 ease-out shadow-sm">
                  <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="font-bold text-foreground text-sm lg:text-base group-hover:text-secondary transition-colors duration-300">Experiential Learning</h3>
                  <p className="text-muted-foreground text-xs lg:text-sm">That drives real growth</p>
                </div>
              </div>

              <div className="hidden md:block w-px h-10 bg-gradient-to-b from-transparent via-border to-transparent shrink-0 opacity-70"></div>

              {/* Point 3 */}
              <div className="col-span-2 flex flex-col md:flex-row items-center md:items-center gap-3 md:gap-4 w-full md:w-1/3 justify-center md:justify-start group transition-transform duration-300 ease-out cursor-default motion-safe:hover:-translate-y-0.5">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-muted text-foreground flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors duration-300 ease-out shadow-sm">
                  <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="font-bold text-foreground text-sm lg:text-base group-hover:text-secondary transition-colors duration-300">Holistic Development</h3>
                  <p className="text-muted-foreground text-xs lg:text-sm">Beyond the classroom</p>
                </div>
              </div>

            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
