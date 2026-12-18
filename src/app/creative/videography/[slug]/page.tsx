import { getVideographyWorks, getVideographyWorkBySlug } from "@/data/creative";
import { notFound } from "next/navigation";
import { TransitionLink } from "@/components/layout/PageTransition";
import { ArrowLeft, Film, Info, Layers, Sliders } from "lucide-react";
import type { Metadata } from "next";

import { routeMetadata } from "@/lib/metadata";
import { assetPath } from "@/lib/paths";

export async function generateStaticParams() {
  return getVideographyWorks().map((work) => ({
    slug: work.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const work = getVideographyWorkBySlug(resolvedParams.slug);

  if (!work) {
    return routeMetadata(`/creative/videography/${resolvedParams.slug}/`, {
      title: "Work Not Found | DEMONZ VIDEOGRAPHY",
    });
  }

  return routeMetadata(`/creative/videography/${resolvedParams.slug}/`, {
    title: `${work.title} | DEMONZ VIDEOGRAPHY`,
    description: work.shortIntro,
  });
}

export default async function VideographyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const work = getVideographyWorkBySlug(resolvedParams.slug);

  if (!work) {
    notFound();
  }

  return (
    <div className="bg-background min-h-screen text-foreground selection:bg-brand-purple selection:text-white">
      {/* Hero Visual Video Player */}
      <section className="relative min-h-[70vh] flex flex-col items-center justify-center pt-32 pb-16 overflow-hidden bg-brand-purple/5">
        <div className="absolute top-24 left-6 md:left-12 z-30">
          <TransitionLink href="/creative/videography" className="inline-flex items-center gap-2 text-foreground/70 hover:text-brand-purple transition-colors font-bold tracking-widest text-xs uppercase group bg-surface/50 backdrop-blur-md px-4 py-2 rounded-full border border-foreground/10">
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
            BACK TO VIDEOGRAPHY
          </TransitionLink>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background z-10 pointer-events-none" />

        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto flex flex-col items-center mb-8">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <span className="px-3.5 py-1.5 border border-brand-purple/40 bg-brand-purple/10 rounded-full text-xs font-mono tracking-widest uppercase text-brand-purple-light">
              {work.category}
            </span>
            <span className="px-3 py-1 border border-foreground/10 rounded-full text-xs font-mono text-foreground/50 uppercase">
              {work.year}
            </span>
            <span className="px-3 py-1 border border-foreground/10 rounded-full text-xs font-mono text-foreground-muted uppercase">
              Duration: {work.duration}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase mb-4 text-balance text-foreground">
            {work.title}
          </h1>
          <p className="text-sm sm:text-lg md:text-xl text-foreground-muted font-light text-balance mb-8 font-mono">
            {work.tagline}
          </p>
        </div>

        {/* Video Player Display */}
        <div className="relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-center">
          <div className={`w-full ${work.width < work.height ? "max-w-[420px]" : "max-w-[960px]"} rounded-2xl border-4 md:border-8 border-surface bg-surface shadow-2xl overflow-hidden p-2 sm:p-4`}>
            <div
              className="relative w-full rounded-xl overflow-hidden bg-surface flex items-center justify-center"
              style={{
                aspectRatio: `${work.width} / ${work.height}`,
              }}
            >
              <video
                poster={work.poster || assetPath("/assets/photography/Creative/video%20grafi/videpgrafi-poster.webp")}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain"
              >
                {work.webm && <source src={work.webm} type="video/webm" />}
                <source src={work.video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative & Technical Study Section */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-background relative z-30">
        <div className="max-w-4xl mx-auto space-y-20">
          {/* Overview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-16 border-b border-foreground/10">
            <div className="md:col-span-2">
              <h2 className="text-xs font-mono font-bold tracking-widest text-brand-purple-light uppercase mb-4 flex items-center gap-2">
                <Info size={14} />
                <span>01 // Motion Context</span>
              </h2>
              <p className="text-xl md:text-2xl font-light text-balance leading-relaxed text-foreground">
                {work.shortIntro}
              </p>
            </div>
            <div className="space-y-5 text-xs font-mono">
              <div>
                <span className="text-foreground/40 uppercase block mb-1">Discipline</span>
                <p className="text-sm font-medium text-foreground">{work.category}</p>
              </div>
              <div>
                <span className="text-foreground/40 uppercase block mb-1">Focus / Role</span>
                <p className="text-sm font-medium text-foreground">{work.role}</p>
              </div>
              <div>
                <span className="text-foreground/40 uppercase block mb-1">Timeline</span>
                <p className="text-sm font-medium text-foreground">{work.year}</p>
              </div>
            </div>
          </div>

          {/* Cinematographic Study */}
          <div>
            <h2 className="text-xs font-mono font-bold tracking-widest text-brand-purple-light uppercase mb-6 flex items-center gap-2">
              <Layers size={14} />
              <span>02 // Cinematographic Analysis</span>
            </h2>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed font-light">
              {work.description}
            </p>
          </div>

          {/* Motion Dynamics Breakdown */}
          <div className="bg-surface/40 border border-foreground/10 rounded-3xl p-8 md:p-12">
            <h2 className="text-xs font-mono font-bold tracking-widest text-brand-purple-light uppercase mb-8 flex items-center gap-2">
              <Sliders size={14} />
              <span>03 // Visual Dynamics &amp; Pacing</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xs font-mono text-foreground/50 uppercase mb-2">Composition</h3>
                <p className="text-sm text-foreground/80 font-light leading-relaxed">
                  {work.visualDetails.composition}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-mono text-foreground/50 uppercase mb-2">Lighting</h3>
                <p className="text-sm text-foreground/80 font-light leading-relaxed">
                  {work.visualDetails.lighting}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-mono text-foreground/50 uppercase mb-2">Sequence &amp; Pacing</h3>
                <p className="text-sm text-foreground/80 font-light leading-relaxed">
                  {work.visualDetails.pacing}
                </p>
              </div>
            </div>
          </div>

          {/* Technical Specifications (Factual) */}
          <div className="bg-surface/30 border border-foreground/10 rounded-3xl p-8 md:p-12">
            <h2 className="text-xs font-mono font-bold tracking-widest text-brand-purple-light uppercase mb-8 flex items-center gap-2">
              <Film size={14} />
              <span>04 // Technical Specifications</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs font-mono">
              <div>
                <span className="text-foreground/40 uppercase block mb-1">Resolution</span>
                <p className="text-sm text-foreground font-medium">{work.technicalDetails.resolution}</p>
              </div>
              <div>
                <span className="text-foreground/40 uppercase block mb-1">Container &amp; Codec</span>
                <p className="text-sm text-foreground font-medium">{work.technicalDetails.format}</p>
              </div>
              <div>
                <span className="text-foreground/40 uppercase block mb-1">Duration</span>
                <p className="text-sm text-foreground font-medium">{work.technicalDetails.duration}</p>
              </div>
              <div>
                <span className="text-foreground/40 uppercase block mb-1">Camera</span>
                <p className="text-sm text-foreground-muted font-medium">{work.technicalDetails.camera}</p>
              </div>
            </div>
          </div>

          {/* Tools & Disciplines */}
          <div>
            <h2 className="text-xs font-mono font-bold tracking-widest text-brand-purple-light uppercase mb-6">
              05 // Applied Disciplines &amp; Tools
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {work.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-xs font-mono text-foreground/80 bg-surface/60 border border-foreground/10 px-4 py-2 rounded-full"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Footer */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-surface/40 border-t border-foreground/10 relative z-30">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <TransitionLink
            href="/creative/videography"
            className="flex items-center gap-3 text-xs font-mono tracking-widest uppercase text-foreground-muted hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Return to Videography</span>
          </TransitionLink>

          <TransitionLink
            href="/creative"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-foreground/60 hover:text-foreground transition-colors px-6 py-3 rounded-full border border-foreground/10 hover:border-foreground/30"
          >
            Creative Directory
          </TransitionLink>
        </div>
      </section>
    </div>
  );
}

