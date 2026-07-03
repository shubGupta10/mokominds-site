"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

const PARTNERSHIP_OPTIONS = [
  "Annual Support for Schools",
  "Practical, Hands-on Learning",
  "After-School Enrichment Sessions",
  "Nature & Outdoor Learning",
  "Parent & Educator Workshops",
  "Community & Cultural Events",
  "Summer & Winter Camps",
  "Other"
];

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="bg-muted rounded-2xl p-8 lg:p-12 border border-border flex flex-col items-center justify-center text-center h-full min-h-[400px]">
        <h3 className="text-2xl font-bold tracking-tight text-foreground mb-4">Message Sent</h3>
        <p className="text-muted-foreground mb-8">
          Thank you for reaching out. We will get back to you shortly.
        </p>
        <Button onClick={() => setIsSubmitted(false)} variant="outline">
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-foreground">Your Name</label>
          <input 
            type="text" 
            id="name" 
            required
            placeholder="e.g. Sarah Smith"
            className="h-12 px-4 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-base placeholder:text-muted-foreground"
          />
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium text-foreground">Your Email</label>
          <input 
            type="email" 
            id="email" 
            required
            placeholder="sarah@example.com"
            className="h-12 px-4 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-base placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-sm font-medium text-foreground">Phone Number</label>
          <input 
            type="tel" 
            id="phone" 
            placeholder="+91 98765 43210"
            className="h-12 px-4 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-base placeholder:text-muted-foreground"
          />
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="organization" className="text-sm font-medium text-foreground">School / Learning Centre</label>
          <input 
            type="text" 
            id="organization" 
            required
            placeholder="e.g. The Bright School"
            className="h-12 px-4 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-base placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="interest" className="text-sm font-medium text-foreground">How can we help?</label>
        <select 
          id="interest" 
          required
          defaultValue=""
          className="h-12 px-4 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-base appearance-none"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundPosition: 'right 1rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em' }}
        >
          <option value="" disabled>Select an area of interest...</option>
          {PARTNERSHIP_OPTIONS.map((option, idx) => (
            <option key={idx} value={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium text-foreground">Your Message</label>
        <textarea 
          id="message" 
          required
          rows={5}
          placeholder="Tell us a little bit about what you're looking for..."
          className="p-4 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-base resize-none placeholder:text-muted-foreground"
        ></textarea>
      </div>

      <div className="pt-2">
        <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto h-12 px-8 text-base">
          {isSubmitting ? "Sending..." : "Send Message"}
        </Button>
      </div>
      
    </form>
  );
}
