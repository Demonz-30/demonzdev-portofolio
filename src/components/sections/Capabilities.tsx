"use client";

import { useScrollReveal } from "@/lib/useScrollReveal";

import { primaryCapabilities } from "@/data/capabilities";

export function Capabilities() {
  const sectionRef = useScrollReveal<HTMLElement>({ selector: "[data-home-reveal]", stagger: 0.07 });

  return (
    <section ref={sectionRef} id="capabilities" className="py-32 md:py-44 px-6 md:px-12 bg-background relative z-10 border-t border-foreground/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div data-home-reveal className="flex flex-col md:flex-row md:items-end justify-between mb-20 md:mb-28 gap-6 border-b border-foreground/10 pb-8">
          <div>
            <span className="text-xs font-mono tracking-widest text-brand-purple-light uppercase mb-4 block">
              02 // CAPABILITIES
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter text-foreground uppercase">
              HOW I BUILD
            </h2>
          </div>
          <p className="text-sm md:text-base text-foreground-muted max-w-md font-light">
            Core engineering pillars focused on building reliable, modern, and scalable software systems.
          </p>
        </div>

        {/* Architectural Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-b border-foreground/10 divide-y divide-white/10 lg:divide-y-0">
          {primaryCapabilities.map((group, index) => {
            const isRightCol = index % 2 === 1;
            const isBottomRow = index >= 2;

            return (
              <div 
                key={group.id}
                data-home-reveal
                className={`py-12 md:py-16 ${
                  isRightCol ? "lg:pl-16 lg:border-l lg:border-foreground/10" : "lg:pr-16"
                } ${
                  isBottomRow ? "lg:border-t lg:border-foreground/10" : ""
                } flex flex-col justify-between group transition-colors duration-300 hover:bg-foreground/[0.015]`}
              >
                <div>
                  {/* Top Metadata Row: Index + Domain */}
                  <div className="flex items-baseline justify-between mb-8">
                    <span className="font-mono text-3xl md:text-4xl font-light text-foreground-muted/70 group-hover:text-brand-purple-light transition-colors duration-300">
                      {group.id}
                    </span>
                    <span className="text-[11px] font-mono text-foreground-muted/80 uppercase tracking-widest">
                      {group.tagline}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-black text-foreground uppercase tracking-tight mb-4 group-hover:text-foreground transition-colors">
                    {group.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm md:text-base text-foreground-muted font-light leading-relaxed mb-10 max-w-lg">
                    {group.description}
                  </p>
                </div>

                {/* Technical Specifications */}
                <div className="pt-6 border-t border-foreground/5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-1 h-1 rounded-full bg-brand-purple" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-foreground-muted/80">
                      Core Stack &amp; Protocols
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.technologies.map((tech) => (
                      <span 
                        key={tech}
                        className="text-xs font-mono text-foreground/80 bg-surface/60 border border-foreground/10 px-2.5 py-1 rounded transition-colors group-hover:border-foreground/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
