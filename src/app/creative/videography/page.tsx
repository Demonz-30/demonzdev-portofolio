import { getVideographyWorks } from "@/data/creative";
import { TransitionLink } from "@/components/layout/PageTransition";
import { ArrowLeft, ArrowRight, Film, Play, Clock, Monitor } from "lucide-react";
import type { Metadata } from "next";

import { routeMetadata } from "@/lib/metadata";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = routeMetadata("/creative/videography/", {
  title: "Videography Archive",
  description:
    "Motion capture and documentary videography reel exploring cinematic narrative and observational flow.",
  openGraph: {
    title: "Videography Archive | DEMONZDEV",
    description:
      "Motion capture and documentary videography reel exploring cinematic narrative and observational flow.",
  },
});

export default function VideographyArchivePage() {
  const works = getVideographyWorks();

  return (
    <div className="bg-background min-h-screen text-foreground pt-32 md:pt-40 pb-32 px-6 md:px-12 selection:bg-brand-purple selection:text-white">
      {/* Header & Back Navigation */}
      <div className="max-w-6xl mx-auto mb-16 md:mb-24 border-b border-foreground/10 pb-12">
        <div className="mb-8">
          <TransitionLink
            href="/creative"
            className="inline-flex items-center gap-2.5 text-xs font-mono tracking-widest text-foreground-muted hover:text-foreground transition-colors uppercase"
          >
            <ArrowLeft size={16} />
            <span>BACK TO CREATIVE</span>
          </TransitionLink>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="text-xs font-mono tracking-widest text-brand-purple-light uppercase mb-4 block">
              02 // TIME-BASED MEDIA DISCIPLINE
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-foreground uppercase">
              VIDEOGRAPHY
            </h1>
          </div>
          <div className="max-w-md space-y-3">
            <p className="text-sm md:text-base text-foreground-muted font-light leading-relaxed">
              Motion captures, documentary pacing, and field observation preserving native framing and authentic visual flow.
            </p>
            <div className="flex items-center gap-3 text-xs font-mono text-foreground-muted/80 uppercase">
              <span>{works.length.toString().padStart(2, "0")} Motion Works</span>
              <span>•</span>
              <span>Documentary &amp; Field Video</span>
            </div>
          </div>
        </div>
      </div>

      {/* Videography Showcase List */}
      <div className="max-w-6xl mx-auto space-y-16">
        {works.map((work) => (
          <article
            key={work.id}
            className="rounded-3xl border border-foreground/10 bg-surface/40 overflow-hidden shadow-2xl p-6 sm:p-10 md:p-14"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-brand-purple/10 border border-brand-purple/30 flex items-center justify-center text-brand-purple-light">
                  <Film size={20} />
                </span>
                <span className="text-xs font-mono tracking-widest text-brand-purple-light font-bold">
                  [{work.number}]
                </span>
                <span className="px-3 py-1 rounded-full border border-foreground/10 bg-foreground/5 text-[11px] font-mono text-foreground/80 uppercase">
                  {work.category}
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-foreground-muted">
                <span className="flex items-center gap-1.5">
                  <Clock size={14} className="text-brand-purple-light" />
                  {work.duration}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Monitor size={14} className="text-brand-purple-light" />
                  {work.technicalDetails.resolution}
                </span>
              </div>
            </div>

            {/* Native Aspect Ratio Video Player Container */}
            <div className="relative w-full rounded-2xl overflow-hidden border border-foreground/10 bg-surface shadow-2xl mb-8 flex items-center justify-center p-2 sm:p-4">
              <div
                className={`w-full ${work.width < work.height ? "max-w-[400px]" : "max-w-[960px]"}`}
                style={{
                  aspectRatio: `${work.width} / ${work.height}`,
                }}
              >
                <video
                  poster={work.poster || assetPath("/assets/photography/Creative/video%20grafi/videpgrafi-poster.webp")}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain rounded-xl"
                >
                  {work.webm && <source src={work.webm} type="video/webm" />}
                  <source src={work.video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>

            {/* Video Narrative & Detail Link */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pt-4 border-t border-foreground/10">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground mb-2">
                  {work.title}
                </h2>
                <p className="text-xs sm:text-sm font-mono text-brand-purple-light/80 uppercase tracking-wider mb-4">
                  {work.tagline}
                </p>
                <p className="text-sm md:text-base text-foreground-muted font-light leading-relaxed mb-6">
                  {work.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {work.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs font-mono text-foreground/80 bg-surface/80 border border-foreground/10 px-3 py-1 rounded-full"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="shrink-0">
                <TransitionLink
                  href={`/creative/videography/${work.slug}`}
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-brand-purple text-on-brand hover:bg-brand-purple-light transition-colors text-xs font-mono font-bold tracking-widest uppercase shadow-lg group"
                >
                  <Play size={14} fill="currentColor" />
                  <span>View Video Case Study</span>
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </TransitionLink>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Footer Continuity */}
      <div className="max-w-6xl mx-auto mt-28 pt-12 border-t border-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono">
        <TransitionLink
          href="/creative"
          className="text-foreground-muted hover:text-foreground transition-colors uppercase tracking-widest flex items-center gap-2"
        >
          <ArrowLeft size={14} />
          <span>Return to Creative Directory</span>
        </TransitionLink>
        <TransitionLink
          href="/creative/graphic-design"
          className="text-brand-purple-light hover:text-foreground transition-colors uppercase tracking-widest font-bold flex items-center gap-2"
        >
          <span>Explore Graphic Design</span>
          <span>→</span>
        </TransitionLink>
      </div>
    </div>
  );
}

