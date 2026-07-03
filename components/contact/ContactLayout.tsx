import { Section } from "@/components/layout/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactDetails } from "@/components/contact/ContactDetails";

export function ContactLayout() {
  return (
    <Section className="bg-white pt-0 pb-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="mb-10">
            <h2 className="text-3xl font-medium tracking-tight text-foreground">
              Send us a message
            </h2>
            <p className="text-muted-foreground mt-2">
              Tell us a little about what you're looking for.
            </p>
          </div>
          <ContactForm />
        </div>

        {/* Right Column: Context & Direct Contact */}
        <div className="lg:col-span-4 lg:col-start-9 flex flex-col pt-12 lg:pt-0 border-t border-border lg:border-t-0">
          <ContactDetails />
        </div>

      </div>
    </Section>
  );
}
