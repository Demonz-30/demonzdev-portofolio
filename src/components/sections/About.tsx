"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "@/data/content";

import { assetPath } from "@/lib/paths";
gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const imgElementRef = useRef<HTMLImageElement>(null);
  const cornersRef = useRef<(HTMLDivElement | null)[]>([]);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      // 1. Decorative frame corners subtly appear
      const corners = cornersRef.current.filter(Boolean);
      if (corners.length > 0) {
        tl.fromTo(
          corners,
          { opacity: 0, scale: 0.75 },
          { opacity: 1, scale: 1, duration: 0.4, stagger: 0.08, ease: "power2.out" }
        );
      }

      // 2. Lightweight GPU-friendly portrait entrance: frame settles, curtain lifts,
      // and the photo scales gently into place (transform + opacity only).
      if (glowRef.current) {
        tl.fromTo(
          glowRef.current,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" },
          0
        );
      }

      if (frameRef.current) {
        tl.fromTo(
          frameRef.current,
          { opacity: 0, y: 26, scale: 0.985 },
          { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: "power3.out" },
          "-=0.15"
        );
      }

      if (curtainRef.current) {
        tl.fromTo(
          curtainRef.current,
          { scaleY: 1 },
          { scaleY: 0, duration: 0.95, ease: "power3.inOut" },
          "<"
        );
      }

      if (imgElementRef.current) {
        tl.fromTo(
          imgElementRef.current,
          { scale: 1.08 },
          { scale: 1.0, duration: 1.15, ease: "power3.out" },
          "<"
        );
      }

      // 3. Editorial text sequence reveals with restrained stagger
      const texts = textRef.current?.querySelectorAll(".about-text");
      if (texts && texts.length > 0) {
        tl.fromTo(
          texts,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.09,
            ease: "power3.out",
          },
          "-=0.5"
        );
      }
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      const corners = cornersRef.current.filter(Boolean);
      corners.forEach((el) => el && gsap.set(el, { opacity: 1, scale: 1 }));

      if (glowRef.current) gsap.set(glowRef.current, { opacity: 1, scale: 1 });
      if (frameRef.current) gsap.set(frameRef.current, { opacity: 1, y: 0, scale: 1 });
      if (curtainRef.current) gsap.set(curtainRef.current, { scaleY: 0, opacity: 0 });
      if (imgElementRef.current) gsap.set(imgElementRef.current, { scale: 1 });

      const texts = textRef.current?.querySelectorAll(".about-text");
      if (texts) {
        texts.forEach((el) => gsap.set(el, { opacity: 1, y: 0, filter: "none" }));
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 md:py-40 px-6 md:px-12 bg-background relative z-10 overflow-hidden"
    >
      <div className="max-w-[92rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Large Editorial Portrait Anchor */}
        <div
          className="lg:col-span-6 w-full flex justify-center lg:justify-start"
          data-cursor="image"
        >
          <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-none aspect-[4/5] lg:min-h-[700px]">
            {/* Soft ambient purple halo behind the portrait */}
            <div
              ref={glowRef}
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_35%_25%,rgba(112,0,255,0.28),transparent_65%)] blur-2xl will-change-transform"
            />

            {/* Outer precision frame */}
            <div
              ref={frameRef}
              className="w-full h-full p-2.5 sm:p-3 border border-foreground/10 bg-surface/40 rounded-sm relative will-change-transform"
            >
              <div className="w-full h-full relative overflow-hidden bg-surface rounded-[2px]">
                <Image
                  ref={imgElementRef}
                  src={assetPath("/assets/media/portrait-main.webp")}
                  alt="Demonz Portrait"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover object-[50%_15%] origin-center will-change-transform"
                />
                {/* One-shot reveal curtain (transform only) */}
                <div
                  ref={curtainRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 origin-bottom bg-gradient-to-t from-brand-purple/40 via-background to-background will-change-transform"
                />
              </div>

              {/* Decorative Corner Accents */}
              <div
                ref={(el) => { cornersRef.current[0] = el; }}
                className="absolute -top-2.5 -left-2.5 w-6 h-6 border-t-2 border-l-2 border-brand-purple-light"
              />
              <div
                ref={(el) => { cornersRef.current[1] = el; }}
                className="absolute -bottom-2.5 -right-2.5 w-6 h-6 border-b-2 border-r-2 border-brand-purple-light"
              />
              <div
                ref={(el) => { cornersRef.current[2] = el; }}
                className="absolute -top-2.5 -right-2.5 w-3 h-3 border-t border-r border-foreground/30"
              />
              <div
                ref={(el) => { cornersRef.current[3] = el; }}
                className="absolute -bottom-2.5 -left-2.5 w-3 h-3 border-b border-l border-foreground/30"
              />
            </div>
          </div>
        </div>

        {/* Right: Text Content */}
        <div ref={textRef} className="lg:col-span-6 flex flex-col justify-start pt-2 lg:pt-0">
          <span className="about-text text-xs font-mono tracking-widest text-brand-purple-light uppercase mb-4 block">
            01 // ABOUT &amp; PHILOSOPHY
          </span>

          <h1 className="about-text text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter text-balance mb-6 uppercase leading-[0.95] text-foreground">
            THE BUILDER MINDSET
          </h1>

          <p className="about-text text-lg md:text-xl font-mono text-brand-purple-light mb-8">
            {content.about.heading}
          </p>

          <div className="flex flex-col gap-5 text-sm md:text-base text-foreground-muted font-light leading-relaxed max-w-2xl border-l-2 border-foreground/10 pl-6 mb-8">
            {content.about.paragraphs.map((p, i) => (
              <p key={i} className="about-text text-balance">
                {p}
              </p>
            ))}
          </div>

          {/* Core Philosophy Principles */}
          <div className="about-text space-y-3.5 my-4 border-l-2 border-brand-purple/40 pl-6">
            {content.philosophy.map((line, i) => (
              <p key={i} className="text-xs md:text-sm font-mono text-foreground/80">
                <span className="text-brand-purple-light mr-3">0{i + 1}.</span>
                {line}
              </p>
            ))}
          </div>

          {/* Metric Badges */}
          <div className="about-text mt-8 pt-8 border-t border-foreground/10 flex flex-wrap gap-8 md:gap-12">
            <div className="flex flex-col">
              <span className="text-3xl md:text-5xl font-black text-foreground font-mono">04</span>
              <span className="text-xs tracking-widest uppercase text-brand-purple-light mt-1 font-mono">
                Core Disciplines
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl md:text-5xl font-black text-foreground font-mono">06</span>
              <span className="text-xs tracking-widest uppercase text-brand-purple-light mt-1 font-mono">
                Total Domains
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl md:text-5xl font-black text-foreground font-mono">100%</span>
              <span className="text-xs tracking-widest uppercase text-brand-purple-light mt-1 font-mono">
                Hands-on Builder
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
