import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { TransitionLink } from "@/components/layout/PageTransition";
import { vibeCodingClips, vibeCodingPhotos } from "@/data/vibeCoding";
import { routeMetadata } from "@/lib/metadata";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = routeMetadata("/creative/vibe-coding/", {
  title: "Vibe Coding Archive",
  description:
    "Field documentation of AI-assisted coding sessions: workstation photographs and screen recordings from the Vibe Coding Google Drive archive.",
  openGraph: {
    title: "Vibe Coding Archive | DEMONZDEV",
    description:
      "Field documentation of AI-assisted coding sessions: workstation photographs and screen recordings from the Vibe Coding Google Drive archive.",
  },
});

export default function VibeCodingArchivePage() {
  return (
    <div className="bg-background min-h-screen text-foreground pt-32 md:pt-40 pb-32 px-6 md:px-12 selection:bg-brand-purple selection:text-white">
      <div className="max-w-7xl mx-auto mb-16 md:mb-24 border-b border-foreground/10 pb-12">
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
              04 // AI-ASSISTED ENGINEERING PROCESS
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-foreground uppercase">
              VIBE CODING
            </h1>
          </div>
          <div className="max-w-md space-y-3">
            <p className="text-sm md:text-base text-foreground-muted font-light leading-relaxed">
              Authentic behind-the-scenes documentation from the Google Drive Vibe Coding folder: workstation photographs and screen recordings captured during AI-assisted coding sessions.
            </p>
            <div className="flex items-center gap-3 text-xs font-mono text-foreground-muted/80 uppercase">
              <span>{String(vibeCodingPhotos.length).padStart(2, "0")} Field Photographs</span>
              <span>•</span>
              <span>{String(vibeCodingClips.length).padStart(2, "0")} Screen Clips</span>
            </div>
          </div>
        </div>
      </div>

      {/* Screen Clips */}
      <section className="max-w-7xl mx-auto mb-24" aria-labelledby="vibe-clips-heading">
        <h2 id="vibe-clips-heading" className="text-xs font-mono font-bold tracking-widest text-brand-purple-light uppercase mb-8">
          SCREEN RECORDINGS // {String(vibeCodingClips.length).padStart(2, "0")} CLIPS
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {vibeCodingClips.map((clip) => (
            <article key={clip.id} className="rounded-2xl border border-foreground/10 bg-surface/50 overflow-hidden">
              <div
                className="relative w-full bg-surface"
                style={{ aspectRatio: clip.orientation === "portrait" ? "9 / 16" : "16 / 9" }}
              >
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={assetPath(clip.poster)}
                  src={assetPath(clip.src)}
                  width={clip.width}
                  height={clip.height}
                  className="w-full h-full object-contain bg-background"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between text-[10px] font-mono text-foreground-muted/80 uppercase mb-2">
                  <span>[{clip.number}] Screen Clip</span>
                  <span>{clip.duration}</span>
                </div>
                <h3 className="text-sm font-bold text-foreground uppercase tracking-tight mb-2">{clip.title}</h3>
                <p className="text-xs text-foreground-muted font-light leading-relaxed">{clip.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Field Photographs */}
      <section aria-labelledby="vibe-photos-heading">
        <div className="max-w-7xl mx-auto mb-8">
          <h2 id="vibe-photos-heading" className="text-xs font-mono font-bold tracking-widest text-brand-purple-light uppercase">
            WORKSTATION FIELD NOTES // {String(vibeCodingPhotos.length).padStart(2, "0")} PHOTOGRAPHS
          </h2>
        </div>
        <div className="max-w-7xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {vibeCodingPhotos.map((photo) => (
            <article key={photo.id} className="break-inside-avoid rounded-2xl border border-foreground/10 bg-surface/50 overflow-hidden">
              <div className="relative w-full bg-surface" style={{ aspectRatio: `${photo.width} / ${photo.height}` }}>
                <Image
                  src={assetPath(photo.image)}
                  alt={`${photo.title} — Vibe Coding workstation archive`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between text-[10px] font-mono text-foreground-muted/80 uppercase mb-2">
                  <span>[{photo.number}] Field Photograph</span>
                  <span>{photo.date}</span>
                </div>
                <h3 className="text-sm font-bold text-foreground uppercase tracking-tight mb-2">{photo.title}</h3>
                <p className="text-xs text-foreground-muted font-light leading-relaxed">{photo.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto mt-28 pt-12 border-t border-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono">
        <TransitionLink
          href="/creative"
          className="text-foreground-muted hover:text-foreground transition-colors uppercase tracking-widest flex items-center gap-2"
        >
          <ArrowLeft size={14} />
          <span>Return to Creative Directory</span>
        </TransitionLink>
        <span className="text-foreground-muted/80 uppercase tracking-wider">
          Source // Google Drive FOTOGRAFI / Vibe Coding
        </span>
      </div>
    </div>
  );
}
