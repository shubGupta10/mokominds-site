"use client";

import React, { useState } from "react";
import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Plus, Minus } from "lucide-react";

const MOCK_FAQS = [
  {
    id: "faq-1",
    question: "What age groups do you work with?",
    answer: "We primarily work with students from early childhood through secondary school, tailoring our experiential learning programs to be age-appropriate, engaging, and developmentally impactful."
  },
  {
    id: "faq-2",
    question: "Do you customise programmes for each school?",
    answer: "Absolutely. Every school has a unique culture and set of needs. We collaborate closely with your educators to ensure our workshops align perfectly with your existing goals."
  },
  {
    id: "faq-3",
    question: "How long are your workshops?",
    answer: "Our sessions are highly flexible, ranging from single 90-minute immersion workshops to term-long collaborative programs, depending on your school's specific objectives."
  },
  {
    id: "faq-4",
    question: "Do you travel to schools?",
    answer: "Yes, we bring the Moko Minds experience directly to your classrooms. We provide all necessary materials and setup, ensuring a seamless experience for your staff and students."
  },
  {
    id: "faq-5",
    question: "How can our school work with Moko Minds?",
    answer: "Simply schedule a discovery call with our team. We'll discuss your school's vision, outline potential learning pathways, and design a program that fits your schedule."
  }
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <Section className="bg-background" id="faq">
      <div className="w-full">
        
        {/* Editorial 5/7 Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Left Column (5): Static Introduction */}
          <div className="lg:col-span-5 flex flex-col items-start pt-2">
            <SectionHeader 
              label="Frequently Asked Questions"
              title="Answers to Your Questions"
              description="Everything you need to know about working with Moko Minds to transform your learning environment."
              className="mb-0 md:mb-0 lg:mb-0"
            />
          </div>

          {/* Right Column (7): The Accordion */}
          <div className="lg:col-span-7 flex flex-col border-t border-border">
            {MOCK_FAQS.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div 
                  key={faq.id} 
                  className={`border-b transition-colors duration-300 ${
                    isOpen ? "border-transparent border-l-4 border-secondary pl-6 -ml-[28px]" : "border-border"
                  }`}
                >
                  <button
                    className="w-full py-6 flex items-center justify-between text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-sm"
                    onClick={() => handleToggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                  >
                    <span className={`text-xl font-medium pr-8 transition-colors ${isOpen ? "text-secondary" : "text-foreground group-hover:text-primary"}`}>
                      {faq.question}
                    </span>
                    <span className="text-muted-foreground shrink-0">
                      {isOpen ? (
                        <Minus className="w-5 h-5" />
                      ) : (
                        <Plus className="w-5 h-5" />
                      )}
                    </span>
                  </button>
                  
                  <div
                    id={`faq-answer-${faq.id}`}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                    aria-hidden={!isOpen}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-8 text-lg text-muted-foreground leading-relaxed pr-8 lg:pr-12">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </Section>
  );
}
