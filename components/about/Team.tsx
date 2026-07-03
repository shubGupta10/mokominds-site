import { Section } from "@/components/layout/Section";

export function Team() {
  return (
    <Section className="bg-white" id="team">
      <div className="w-full">
        
        {/* Header */}
        <div className="mb-16 lg:mb-24 text-center">
          <div className="mb-4">
            <h2 className="text-sm font-bold tracking-widest uppercase text-muted-foreground">
              Leadership
            </h2>
          </div>
          <h3 className="text-4xl md:text-5xl font-medium tracking-tight text-foreground">
            Meet the Team
          </h3>
        </div>

        {/* Professional Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-12 gap-y-16">
          
          {/* Founder */}
          <div className="md:col-span-5 md:col-start-2 flex flex-col">
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-muted mb-6">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1600&auto=format&fit=crop" 
                alt="Monia Jain - Founder"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="text-2xl font-bold tracking-tight text-foreground mb-1">Monia Jain</h4>
              <p className="text-base font-medium text-muted-foreground mb-4">Founder</p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Dedicated to creating meaningful learning experiences that nurture curiosity, creativity, and confidence in children.
              </p>
            </div>
          </div>

          {/* Co-Founder */}
          <div className="md:col-span-5 flex flex-col">
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-muted mb-6">
              <img 
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1600&auto=format&fit=crop" 
                alt="Komal Jain - Co-Founder"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="text-2xl font-bold tracking-tight text-foreground mb-1">Komal Jain</h4>
              <p className="text-base font-medium text-muted-foreground mb-4">Co-Founder</p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Focused on child development, experiential learning, and deep school engagement.
              </p>
            </div>
          </div>

        </div>

      </div>
    </Section>
  );
}
