import { Section } from "@/components/layout/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactDetails } from "@/components/contact/ContactDetails";

export function ContactLayout() {
  return (
    <Section className="bg-background pt-2 pb-20 lg:pt-4 lg:pb-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden shadow-card">
        {/* Left Panel: Sage Green Form */}
        <div className="lg:col-span-7 bg-secondary-dark text-secondary-foreground p-6 sm:p-8 lg:p-10">
          <div className="mb-7">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-secondary-foreground">
              Send us a message
            </h2>
            <p className="text-sm sm:text-base text-secondary-foreground mt-1.5">
              Tell us a little about what you&apos;re looking for.
            </p>
          </div>
          <ContactForm />
        </div>

        {/* Right Panel: Warm Cream Direct Contact */}
        <div className="lg:col-span-5 bg-muted text-foreground p-6 sm:p-8 lg:p-10">
          <ContactDetails />
        </div>
      </div>
    </Section>
  );
}
