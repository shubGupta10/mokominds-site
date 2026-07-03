"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowRight, Calendar, CalendarDays, BookOpen, Handshake, Star, Users, Sun } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { cn } from "@/lib/utils";
import Image from "next/image";

const PLACEHOLDER_IMAGES = [
  "/images/gallery/image5.jpg",
  "/images/gallery/image6.jpg",
  "/images/gallery/image7.jpg",
  "/images/gallery/image8.jpg",
];

const METHODOLOGIES = [
  "Project-Based Learning (PBL)",
  "Experiential-Based Learning (EBL)",
  "Inquiry-Based Learning",
  "Collaborative Learning",
  "Nature-Based Learning",
  "Play-Based Learning (Early Years)",
  "Social-Emotional Learning (SEL)",
];

const DEVELOPMENT_AREAS = [
  "Practical, Hands-on Learning",
  "Emotional Intelligence",
  "Communication Skills",
  "Leadership Development",
  "Creative Thinking",
  "Critical Thinking & Problem Solving",
  "Team Building & Collaboration",
  "Mindfulness & Wellbeing",
  "Public Speaking",
  "Social Awareness",
  "Confidence & Self-Expression",
  "Environmental Awareness",
  "Entrepreneurship & Innovation",
  "Confidence Building",
];

const PROJECT_THEMES = [
  "Sustainability & Environment",
  "Community & Social Impact",
  "Health & Wellbeing",
  "Culture & Heritage",
  "Innovation & Design Thinking",
  "Financial Literacy",
  "Leadership & Citizenship",
  "Nature & Conservation",
];

const DELIVERY_FORMATS = [
  "Weekly Classes",
  "Monthly Workshops",
  "Term-Based Programs",
  "Annual Support for Schools",
  "Special Activity Days",
  "School Events & Engagement Activities",
  "Community Events",
  "Cultural Experiences",
  "Summer & Winter Camps",
];

export function SchoolPartnershipDetails() {
  const [selectedArea, setSelectedArea] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || userInteracted) return;

    // Auto-play disabled to keep user in control
    // const interval = setInterval(() => {
    //   setSelectedArea((prev) => (prev + 1) % DEVELOPMENT_AREAS.length);
    // }, 2000);
    // return () => clearInterval(interval);
  }, [isInView, userInteracted]);

  return (
    <Section className="bg-white" id="school-partnerships">
      
      {/* Program Areas & Methodologies */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24 lg:mb-32">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <SectionHeader 
            label="Learning Areas"
            title="Learning by Doing"
            className="mb-0"
          />
          <p className="text-xl text-muted-foreground leading-relaxed">
            At Moko Minds, our learning experiences are built around experiential, inquiry-driven, and project-based approaches. By helping children learn through exploring, creating, and reflecting, we create an environment where every child feels heard, seen, comfortable, and never pressured to learn.
          </p>
        </div>
        
        <div className="lg:col-span-7 pt-4">
          <h3 className="text-xl font-bold uppercase tracking-wider text-foreground mb-8">
            Learning Methodologies
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-1">
            {METHODOLOGIES.map((methodology, index) => (
              <li key={index} className="flex items-center gap-3 py-4 border-t border-border group">
                <ArrowRight className="w-4 h-4 text-primary shrink-0 group-hover:translate-x-1 transition-transform" />
                <span className="text-foreground font-medium text-lg">
                  {methodology}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Development Areas - Accordion & Sticky Image Layout */}
      <div className="mb-24 lg:mb-32" ref={sectionRef}>
        <h2 className="text-xl font-bold uppercase tracking-wider text-muted-foreground mb-12">
          Development Areas
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start relative">
          
          {/* Left: The List (Accordion on mobile, vertical list on desktop) */}
          <div className="flex flex-col gap-1.5">
            {DEVELOPMENT_AREAS.map((area, index) => {
              const isSelected = selectedArea === index;
              return (
                <div 
                  key={index} 
                  className={cn(
                    "rounded-xl transition-all duration-300",
                    isSelected ? "bg-secondary text-secondary-foreground shadow-md overflow-hidden" : "bg-transparent text-foreground hover:bg-muted"
                  )}
                >
                  {/* Tab Header / Button */}
                  <button
                    onClick={() => {
                      setSelectedArea(index);
                      setUserInteracted(true);
                    }}
                    className="w-full flex items-center gap-3 p-3 sm:p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xl"
                  >
                    {/* Minimal Icon Box */}
                    <div className={cn(
                      "w-8 h-8 shrink-0 rounded-lg flex items-center justify-center transition-colors duration-300",
                      isSelected ? "bg-background text-secondary" : "border border-border text-muted-foreground bg-card"
                    )}>
                      <div className={cn(
                        "w-2 h-2 rounded-full transition-colors duration-300", 
                        isSelected ? "bg-secondary" : "bg-muted-foreground"
                      )} />
                    </div>
                    
                    {/* Title */}
                    <span className={cn(
                      "text-base font-medium transition-colors duration-300",
                      isSelected ? "text-secondary-foreground" : "text-foreground"
                    )}>
                      {area}
                    </span>
                  </button>
                  
                  {/* Mobile-Only Inline Image (Accordion Content) */}
                  <div className={cn(
                    "lg:hidden grid transition-all duration-500 ease-in-out",
                    isSelected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}>
                    <div className="overflow-hidden">
                      <div className="px-4 pb-4">
                         <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-muted">
                            {PLACEHOLDER_IMAGES.map((src, imgIndex) => {
                              const isActive = (selectedArea % PLACEHOLDER_IMAGES.length) === imgIndex;
                              return (
                                <div 
                                  key={src}
                                  className={cn(
                                    "absolute inset-0 transition-opacity duration-1000",
                                    isActive ? "opacity-100 z-10" : "opacity-0 z-0"
                                  )}
                                >
                                  <Image 
                                    src={src} 
                                    alt="Development Area"
                                    fill
                                    sizes="(max-width: 1200px) 100vw, 50vw"
                                    className="object-cover"
                                  />
                                </div>
                              );
                            })}
                         </div>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Right: The Desktop Sticky Image Panel */}
          <div className="hidden lg:block sticky top-32">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden bg-muted shadow-lg">
              {PLACEHOLDER_IMAGES.map((src, index) => {
                const isActive = (selectedArea % PLACEHOLDER_IMAGES.length) === index;
                return (
                  <div 
                    key={src}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-1000 ease-in-out",
                      isActive ? "opacity-100 z-10" : "opacity-0 z-0"
                    )}
                  >
                    <Image 
                      src={src} 
                      alt="Development Area"
                      fill
                      sizes="(max-width: 1200px) 100vw, 50vw"
                      className={cn(
                        "object-cover transition-transform duration-[10000ms] ease-out",
                        isActive ? "scale-105" : "scale-100"
                      )}
                    />
                  </div>
                );
              })}
            </div>
          </div>
          
        </div>
      </div>

      {/* Themes & Delivery Formats - Structural Table of Contents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 pt-16 border-t border-border">
        
        {/* Project Themes */}
        <div>
          <h3 className="text-xl font-bold uppercase tracking-wider text-muted-foreground mb-8">
            Project Themes
          </h3>
          <div className="flex flex-wrap gap-3">
            {PROJECT_THEMES.map((theme, index) => (
              <div 
                key={index} 
                className="px-5 py-2.5 rounded-xl border border-border bg-card text-foreground font-medium hover:border-primary transition-colors cursor-default"
              >
                {theme}
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Formats */}
        <div>
          <h3 className="text-xl font-bold uppercase tracking-wider text-muted-foreground mb-8">
            Delivery Formats
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DELIVERY_FORMATS.map((format, index) => {
              const formatIcons = [Calendar, CalendarDays, BookOpen, Handshake, Star, Users, Sun];
              const Icon = formatIcons[index] || Calendar;
              return (
                <div 
                  key={index} 
                  className="flex flex-col gap-4 p-5 rounded-xl border border-border bg-card hover:border-secondary transition-colors"
                >
                  <Icon className="w-6 h-6 text-secondary" />
                  <span className="text-foreground font-medium">
                    {format}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </Section>
  );
}
