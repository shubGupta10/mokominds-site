import { Section } from "@/components/layout/Section";

export function Workshops() {
  return (
    <Section className="bg-white py-20 lg:py-32" id="workshops">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
        
        {/* Left Column: Title */}
        <div className="lg:col-span-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground sticky top-32">
            Workshops
          </h2>
        </div>

        {/* Right Column: Audiences */}
        <div className="lg:col-span-8 flex flex-col">
          
          {/* For Students */}
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 py-10 border-t border-border/50 group">
            <h3 className="text-xl font-bold uppercase tracking-wider text-accent shrink-0 sm:w-40 pt-1">
              For Students
            </h3>
            <p className="text-xl text-muted-foreground leading-relaxed font-medium">
              Interactive sessions that focus on personal growth, communication, confidence, creativity, leadership, emotional wellbeing, and real-world learning.
            </p>
          </div>

          {/* For Parents */}
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 py-10 border-t border-border/50 group">
            <h3 className="text-xl font-bold uppercase tracking-wider text-secondary shrink-0 sm:w-40 pt-1">
              For Parents
            </h3>
            <p className="text-xl text-muted-foreground leading-relaxed font-medium">
              Practical and engaging workshops that support families in understanding child development, nutrition, positive parenting, emotional intelligence, and modern-day parenting challenges.
            </p>
          </div>

          {/* For Educators */}
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 py-10 border-t border-border/50 border-b group">
            <h3 className="text-xl font-bold uppercase tracking-wider text-primary shrink-0 sm:w-40 pt-1">
              For Educators
            </h3>
            <p className="text-xl text-muted-foreground leading-relaxed font-medium">
              Professional development programs that explore experiential learning, project-based learning, student engagement, social-emotional learning, and child-centered teaching practices.
            </p>
          </div>

        </div>

      </div>
    </Section>
  );
}
