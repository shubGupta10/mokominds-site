"use client";

import { useState, useEffect } from "react";
import { Section } from "@/components/layout/Section";
import { X } from "lucide-react";
import Image from "next/image";

type LayoutType = "featured-left" | "featured-right" | "featured-center";

interface GalleryCategory {
  title: string;
  layout: LayoutType;
  images: {
    src: string;
    alt: string;
  }[];
}

const CATEGORIES: GalleryCategory[] = [
  {
    title: "Learning Experiences",
    layout: "featured-left",
    images: [
      { src: "/images/gallery/image1.jpg", alt: "Students in a classroom setting" },
      { src: "/images/gallery/image2.jpg", alt: "Teacher interacting with students" },
      { src: "/images/gallery/image3.jpg", alt: "Students collaborating on a desk" },
    ]
  },
  {
    title: "Project-Based Learning (PBL)",
    layout: "featured-right",
    images: [
      { src: "/images/gallery/image4.jpg", alt: "Students collaborating on a group project" },
      { src: "/images/gallery/image5.jpg", alt: "Hands-on making and building" },
      { src: "/images/gallery/image6.jpg", alt: "Children presenting a project" },
    ]
  },
  {
    title: "Experiential Learning Activities",
    layout: "featured-center",
    images: [
      { src: "/images/gallery/image7.jpg", alt: "Children learning through experience" },
      { src: "/images/gallery/image8.jpg", alt: "Active learning outside" },
      { src: "/images/gallery/image9.jpg", alt: "Hands-on activity" },
    ]
  },
  {
    title: "Community events",
    layout: "featured-left",
    images: [
      { src: "/images/gallery/image10.jpg", alt: "Large community event" },
      { src: "/images/gallery/image11.jpg", alt: "Parents and students together" },
      { src: "/images/gallery/image12.jpg", alt: "Community engagement" },
    ]
  },
  {
    title: "Parent workshops",
    layout: "featured-right",
    images: [
      { src: "/images/gallery/image13.jpg", alt: "Workshop facilitation" },
      { src: "/images/gallery/image14.jpg", alt: "Team workshop session" },
      { src: "/images/gallery/image15.jpg", alt: "Large group interactive workshop" },
    ]
  },
  {
    title: "Cultural experiences",
    layout: "featured-center",
    images: [
      { src: "/images/gallery/image16.jpg", alt: "Child exploring nature" },
      { src: "/images/gallery/image17.jpg", alt: "Nature walk and discovery" },
      { src: "/images/gallery/image18.jpg", alt: "Outdoor team activity" },
    ]
  },
  {
    title: "Sessions around nutrition and child development",
    layout: "featured-left",
    images: [
      { src: "/images/gallery/image1.jpg", alt: "Summer camp group photo" },
      { src: "/images/gallery/image2.jpg", alt: "Camp fire activity" },
      { src: "/images/gallery/image3.jpg", alt: "Outdoor camp learning" },
    ]
  }
];

export function GalleryContent() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Close lightbox on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const renderImage = (image: { src: string; alt: string }) => (
    <div className="relative w-full h-full cursor-pointer group" onClick={() => setSelectedImage(image.src)}>
      <Image 
        src={image.src} 
        alt={image.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
      />
    </div>
  );

  return (
    <>
      <Section className="bg-white pb-32 pt-0">
        <div className="flex flex-col gap-24 lg:gap-40">
          {CATEGORIES.map((category, idx) => (
            <div key={idx} className="flex flex-col">
              
              {/* Category Header */}
              <div className="flex items-center gap-6 mb-10">
                <span className="text-sm font-bold tracking-[0.2em] uppercase text-foreground/90">
                  {category.title}
                </span>
                <div className="h-[1px] flex-1 bg-border/60"></div>
              </div>

              {/* Layout Patterns */}
              {category.layout === "featured-left" && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 lg:gap-8">
                  <div className="md:col-span-8 lg:col-span-9 aspect-[16/9] md:aspect-auto md:h-full rounded-[1.5rem] overflow-hidden bg-muted">
                    {renderImage(category.images[0])}
                  </div>
                  <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-4 md:gap-6 lg:gap-8">
                    <div className="aspect-square md:aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-muted">
                      {renderImage(category.images[1])}
                    </div>
                    <div className="aspect-square md:aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-muted">
                      {renderImage(category.images[2])}
                    </div>
                  </div>
                </div>
              )}

              {category.layout === "featured-right" && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 lg:gap-8">
                  <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-4 md:gap-6 lg:gap-8 order-2 md:order-1">
                    <div className="aspect-square md:aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-muted">
                      {renderImage(category.images[0])}
                    </div>
                    <div className="aspect-square md:aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-muted">
                      {renderImage(category.images[1])}
                    </div>
                  </div>
                  <div className="md:col-span-8 lg:col-span-9 aspect-[16/9] md:aspect-auto md:h-full rounded-[1.5rem] overflow-hidden bg-muted order-1 md:order-2">
                    {renderImage(category.images[2])}
                  </div>
                </div>
              )}

              {category.layout === "featured-center" && (
                <div className="flex flex-col gap-4 md:gap-6 lg:gap-8">
                  <div className="w-full aspect-[16/7] md:aspect-[21/9] rounded-[1.5rem] overflow-hidden bg-muted">
                    {renderImage(category.images[0])}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
                    <div className="aspect-[4/3] rounded-[1.5rem] overflow-hidden bg-muted">
                      {renderImage(category.images[1])}
                    </div>
                    <div className="aspect-[4/3] rounded-[1.5rem] overflow-hidden bg-muted">
                      {renderImage(category.images[2])}
                    </div>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>
      </Section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm p-4 sm:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 p-2 text-foreground/70 hover:text-foreground transition-colors z-50"
            onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            aria-label="Close preview"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="relative w-full max-w-7xl h-[90vh] flex justify-center items-center" onClick={(e) => e.stopPropagation()}>
             <Image 
               src={selectedImage} 
               alt="Full size preview" 
               fill
               sizes="100vw"
               className="object-contain rounded-lg shadow-2xl" 
             />
          </div>
        </div>
      )}
    </>
  );
}
