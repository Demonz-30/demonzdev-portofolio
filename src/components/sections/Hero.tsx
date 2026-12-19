"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TransitionLink } from "@/components/layout/PageTransition";
import { content } from "@/data/content";
import dynamic from "next/dynamic";
import { HomepageVideoBackground } from "@/components/sections/HomepageVideoBackground";
import { WebGLBoundary } from "@/components/canvas/WebGLGuard";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useDeviceRenderQuality } from "@/lib/useDeviceRenderQuality";
import {
  degradeRenderQuality,
  type RenderQuality,
} from "@/lib/webglQuality";

const DemonzLogo = dynamic(
  () => import("@/components/canvas/DemonzLogo").then((mod) => mod.DemonzLogo),
  {
    ssr: false,
    loading: () => null,
  }
);

import { assetPath } from "@/lib/paths";

const DemonzEffectField = dynamic(
  () => import("@/components/canvas/DemonzLogo").then((mod) => mod.DemonzEffectField),
  { ssr: false, loading: () => null }
);

gsap.registerPlugin(ScrollTrigger);

const ROTATING_ROLES = [
  "PRODUCT ENGINEER",
  "AI BUILDER",
  "CREATIVE DEVELOPER",
  "WEB ENGINEER",
];

function StaticHeroLogo({ sizes }: { sizes: string }) {
  return (
    <Image
      src={assetPath("/assets/brand/demonz-logo-purple-transparent.webp")}
      alt="DEMONZ Logo"
      fill
      sizes={sizes}
      className="object-contain brand-logo"
      priority
    />
  );
}

const MOBILE_LOGO_SIZES = "(max-width: 767px) 86vw, 400px";

let bootWarmupSignalled = false;

function subscribeBoot(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handleWarmup = () => {
    bootWarmupSignalled = true;
    onStoreChange();
  };
  window.addEventListener("demonz:boot-warmup", handleWarmup);
  window.addEventListener("demonz:boot-reveal", handleWarmup);
  return () => {
    window.removeEventListener("demonz:boot-warmup", handleWarmup);
    window.removeEventListener("demonz:boot-reveal", handleWarmup);
  };
}

function getBootSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  if (bootWarmupSignalled || window.__demonz_boot_revealed) return true;
  return !(
    Boolean(document.querySelector(".demonz-preloader")) &&
    !window.__demonz_boot_revealed
  );
}

const getBootServerSnapshot = (): boolean => false;

function useWebGLBootReady(): boolean {
  return useSyncExternalStore(subscribeBoot, getBootSnapshot, getBootServerSnapshot);
}

interface QualityAdjustment {
  key: string;
  quality: RenderQuality;
}

interface WebGLFailureState {
  key: string;
  effectFailed: boolean;
  logoFailed: boolean;
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const roleTextRef = useRef<HTMLSpanElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);
  const scrollProgress = useRef(0);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const detectedQuality = useDeviceRenderQuality(isMobile, prefersReducedMotion);
  const [qualityAdjustment, setQualityAdjustment] = useState<QualityAdjustment | null>(null);
  const [failureState, setFailureState] = useState<WebGLFailureState | null>(null);
  const [inView, setInView] = useState(true);
  const webglActive = useWebGLBootReady();

  const contextKey = `${isMobile ?? "unknown"}:${prefersReducedMotion ?? "unknown"}`;
  const quality =
    qualityAdjustment?.key === contextKey
      ? qualityAdjustment.quality
      : detectedQuality;
  const currentFailures =
    failureState?.key === contextKey
      ? failureState
      : { key: contextKey, effectFailed: false, logoFailed: false };
  const effectFailed = currentFailures.effectFailed;
  const logoFailed = currentFailures.logoFailed;

  const handleSlowFrame = useCallback(() => {
    setQualityAdjustment((current) => {
      const base =
        current?.key === contextKey ? current.quality : detectedQuality;
      if (!base || base === "static") return current;
      return { key: contextKey, quality: degradeRenderQuality(base) };
    });
  }, [contextKey, detectedQuality]);

  const handleEffectContextLost = useCallback(() => {
    setFailureState((current) => ({
      key: contextKey,
      effectFailed: true,
      logoFailed: current?.key === contextKey ? current.logoFailed : false,
    }));
  }, [contextKey]);

  const handleLogoContextLost = useCallback(() => {
    setFailureState((current) => ({
      key: contextKey,
      effectFailed: current?.key === contextKey ? current.effectFailed : false,
      logoFailed: true,
    }));
  }, [contextKey]);

  const desktopReady =
    isMobile === false && prefersReducedMotion !== null && quality !== null;
  const mobileReady =
    isMobile === true && prefersReducedMotion !== null && quality !== null;
  const webglQuality: Exclude<RenderQuality, "static"> =
    quality === "reduced" ? "reduced" : "high";
  const desktopUsesStatic =
    desktopReady &&
    (prefersReducedMotion || quality === "static" || logoFailed);
  const mobileUsesStatic =
    mobileReady &&
    (prefersReducedMotion || quality === "static" || logoFailed);
  const showMobileEffect =
    mobileReady &&
    !prefersReducedMotion &&
    quality !== "static" &&
    !effectFailed;

  useEffect(() => {
    const mm = gsap.matchMedia();
    
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Caret subtle blinking animation
      let caretTween: gsap.core.Tween | null = null;
      if (caretRef.current) {
        caretTween = gsap.to(caretRef.current, {
          opacity: 0,
          duration: 0.53,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut"
        });
      }

      // Typewriter continuous loop
      let roleIndex = 0;
      let charIndex = 0;
      let isDeleting = false;
      let typewriterCall: gsap.core.Tween | null = null;

      // Start with empty text so first role types out upon entrance
      if (roleTextRef.current) {
        roleTextRef.current.textContent = "";
      }

      const typeStep = () => {
        if (!roleTextRef.current) return;
        const currentRole = ROTATING_ROLES[roleIndex];

        if (!isDeleting) {
          // Typing character-by-character (70ms-90ms range)
          charIndex++;
          roleTextRef.current.textContent = currentRole.slice(0, charIndex);

          if (charIndex >= currentRole.length) {
            // Hold full role for ~3 seconds (deliberate, readable)
            isDeleting = true;
            typewriterCall = gsap.delayedCall(3.0, typeStep);
          } else {
            // Typing interval: 80ms
            typewriterCall = gsap.delayedCall(0.08, typeStep);
          }
        } else {
          // Deleting character-by-character (40ms-60ms range)
          charIndex--;
          roleTextRef.current.textContent = currentRole.slice(0, charIndex);

          if (charIndex <= 0) {
            // Pause before typing next role: 400ms (300ms - 500ms range)
            isDeleting = false;
            roleIndex = (roleIndex + 1) % ROTATING_ROLES.length;
            typewriterCall = gsap.delayedCall(0.4, typeStep);
          } else {
            // Deleting interval: 50ms
            typewriterCall = gsap.delayedCall(0.05, typeStep);
          }
        }
      };

      // UI Elements entry — synchronized to reveal as Preloader boot sequence reaches finale
      let hasRevealed = false;
      let fallbackTimer: NodeJS.Timeout | null = null;
      let entranceTl: gsap.core.Timeline | null = null;

      const revealHero = (delay = 0) => {
        if (hasRevealed) return;
        hasRevealed = true;

        if (fallbackTimer) {
          clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }

        if (contentRef.current) {
          contentRef.current.style.opacity = "1";
        }

        entranceTl = gsap.timeline({ delay });

        // 1. Headline (DEMONZDEV wordmark) + Eyebrow: crisp typographical emergence
        entranceTl.fromTo(
          ".hero-eyebrow",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          0.0
        );

        entranceTl.fromTo(
          ".hero-headline",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" },
          0.06
        );

        // 2. Supporting text & rotating role: slightly delayed
        entranceTl.fromTo(
          ".hero-role",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          0.2
        );

        entranceTl.fromTo(
          ".hero-description",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" },
          0.32
        );

        // 3. CTA elements: short stagger
        entranceTl.fromTo(
          ".hero-cta",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          0.45
        );

        // Lock final state so hero copy can never remain mid-fade
        entranceTl.set(
          [".hero-eyebrow", ".hero-headline", ".hero-role", ".hero-description", ".hero-cta"],
          { opacity: 1, y: 0, clearProps: "transform" }
        );

        // Start typewriter loop synchronized with hero entrance
        typewriterCall = gsap.delayedCall(0.5 + delay, typeStep);
      };

      // Check if preloader is active in DOM and hasn't revealed yet
      const isPreloaderActive =
        typeof document !== "undefined" &&
        Boolean(document.querySelector(".demonz-preloader")) &&
        !window.__demonz_boot_revealed;

      const onBootReveal = () => {
        revealHero();
      };

      if (!isPreloaderActive) {
        revealHero(0.1);
      } else {
        // Hero copy stays visible under the opaque preloader overlay.
        // Entrance motion starts only when the boot reveal fires; a failsafe
        // guarantees the animation still runs if the event is ever missed.
        window.addEventListener("demonz:boot-reveal", onBootReveal, { once: true });
        window.addEventListener("demonz:boot-complete", onBootReveal, { once: true });
        fallbackTimer = setTimeout(() => revealHero(), 2000);
      }

      // Scroll Choreography — keep the Hero transition self-contained before Selected Work begins.
      // Scroll Choreography — track scroll progress for 3D DemonzLogo reactivity and lifecycle
      if (containerRef.current) {
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.1,
          onUpdate: (self) => {
            const progress = Math.min(1, Math.max(0, self.progress));
            scrollProgress.current = progress;
            // Fade out UI content as we push through, but never leave the
            // hero copy faded when scroll position is back at the top.
            if (contentRef.current) {
              if (progress <= 0.001) {
                contentRef.current.style.opacity = "1";
                contentRef.current.style.transform = "translateY(0px)";
              } else {
                contentRef.current.style.opacity = Math.max(0, 1 - progress).toString();
                contentRef.current.style.transform = `translateY(${progress * -48}px)`;
              }
            }
            // Disable canvas when scrolled out of view
            const isVisible = progress < 0.99;
            setInView((prev) => (prev !== isVisible ? isVisible : prev));
          }
        });
      }

      return () => {
        window.removeEventListener("demonz:boot-reveal", onBootReveal);
        window.removeEventListener("demonz:boot-complete", onBootReveal);
        if (fallbackTimer) clearTimeout(fallbackTimer);
        if (entranceTl) entranceTl.kill();
        if (typewriterCall) typewriterCall.kill();
        if (caretTween) caretTween.kill();
        if (roleTextRef.current) gsap.killTweensOf(roleTextRef.current);
        if (caretRef.current) gsap.killTweensOf(caretRef.current);
      };
    });
    
    mm.add("(prefers-reduced-motion: reduce)", () => {
      if (contentRef.current) {
        contentRef.current.style.opacity = "1";
      }
      gsap.set(
        [".hero-eyebrow", ".hero-headline", ".hero-role", ".hero-description", ".hero-cta"],
        { opacity: 1, y: 0 }
      );
      if (roleTextRef.current) {
        roleTextRef.current.textContent = ROTATING_ROLES[0];
      }
      if (caretRef.current) {
        caretRef.current.style.display = "none";
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[100svh] md:h-screen w-full flex flex-col justify-center items-center md:items-start px-5 sm:px-6 md:px-12 pt-[max(7.25rem,calc(env(safe-area-inset-top)+6.25rem))] pb-[max(4.75rem,calc(env(safe-area-inset-bottom)+4rem))] md:pt-[max(1rem,env(safe-area-inset-top))] md:pb-[max(1rem,env(safe-area-inset-bottom))] overflow-hidden bg-background">
      <HomepageVideoBackground />

      {/* WebGL Canvas Background / Artifact (Desktop) */}
      <div className="hidden md:flex absolute inset-0 z-0 items-center justify-center opacity-40 artifact-blend pointer-events-auto">
        {desktopReady &&
          (desktopUsesStatic ? (
            <StaticHeroLogo sizes="100vw" />
          ) : (
            <WebGLBoundary fallback={<StaticHeroLogo sizes="100vw" />}>
              <DemonzLogo
                scrollProgress={scrollProgress}
                active={inView && webglActive && !isMobile}
                quality={webglQuality}
                onContextLost={handleLogoContextLost}
              />
            </WebGLBoundary>
          ))}
      </div>

      {/* Animated Geometric Artifact (Mobile) */}
      <div className="flex md:hidden absolute inset-0 z-0 items-center justify-center pointer-events-none overflow-hidden">
        {showMobileEffect && (
          <WebGLBoundary fallback={null}>
            <DemonzEffectField
              scrollProgress={scrollProgress}
              active={inView && webglActive}
              quality={webglQuality}
              onSlowFrame={handleSlowFrame}
              onContextLost={handleEffectContextLost}
            />
          </WebGLBoundary>
        )}

        {mobileReady && (
          <div className="relative w-[min(86vw,400px,51.4svh)] aspect-[454/512] hero-mobile-artifact z-[1]">
            {mobileUsesStatic ? (
              <StaticHeroLogo sizes={MOBILE_LOGO_SIZES} />
            ) : (
              <WebGLBoundary fallback={<StaticHeroLogo sizes={MOBILE_LOGO_SIZES} />}>
                <DemonzLogo
                  scrollProgress={scrollProgress}
                  active={inView && webglActive}
                  mobileFit
                  quality={webglQuality}
                  onContextLost={handleLogoContextLost}
                />
              </WebGLBoundary>
            )}
          </div>
        )}
      </div>

      {/* Typography Overlay */}
      <div ref={contentRef} className="max-w-7xl w-full relative z-10 pointer-events-none mt-0 sm:mt-[4vh] md:mt-[16vh] flex flex-col items-center text-center md:items-start md:text-left">
        <div className="w-full text-center md:text-left overflow-hidden mb-2.5 sm:mb-3">
          <span className="hero-ui-element hero-eyebrow inline-block text-[11px] sm:text-xs font-mono tracking-widest text-brand-purple-light uppercase border border-brand-purple/40 px-3 py-1 sm:px-3.5 sm:py-1 rounded-full bg-surface/80 backdrop-blur-md">
            Creative Technologist
          </span>
        </div>
        <div className="w-full text-center md:text-left overflow-hidden">
          <h1 className="hero-ui-element hero-headline text-[clamp(2.25rem,12.5vw,4.75rem)] md:text-[9.5vw] font-black leading-none tracking-tighter text-foreground uppercase mb-2 text-center md:text-left notranslate break-words" translate="no">
            DEMONZDEV
          </h1>
        </div>
        <div className="w-full max-w-full text-center md:text-left overflow-hidden min-h-8 md:h-8 flex items-center justify-center md:justify-start">
          <h2 className="hero-ui-element hero-role text-sm sm:text-lg md:text-2xl text-foreground/80 font-medium tracking-wide uppercase whitespace-nowrap inline-flex items-center text-center md:text-left max-w-full">
            <span ref={roleTextRef} className="inline-block notranslate" translate="no" suppressHydrationWarning>
              {ROTATING_ROLES[0]}
            </span>
            <span
              ref={caretRef}
              className="inline-block w-[2px] h-[1.1em] bg-brand-purple-light ml-1.5 self-center motion-reduce:hidden"
              aria-hidden="true"
            />
          </h2>
        </div>
        <div className="w-full text-center md:text-left max-w-xl">
          <p className="hero-ui-element hero-description text-sm md:text-base text-foreground-muted font-light leading-relaxed mt-2.5 sm:mt-4 mb-5 sm:mb-8 text-center md:text-left">
            Building digital products, mobile platforms, and interactive systems where engineering depth meets creative execution.
          </p>
        </div>
        <div className="w-full text-center md:text-left hero-ui-element hero-cta flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pointer-events-auto justify-center md:justify-start">
          <TransitionLink
            href="/work"
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-brand-purple hover:bg-brand-purple-light text-on-brand text-xs md:text-sm font-bold tracking-widest uppercase transition-all duration-300 shadow-lg shadow-brand-purple/25 flex items-center justify-center gap-2"
          >
            <span>View Selected Work</span>
            <span>→</span>
          </TransitionLink>
          <TransitionLink
            href="/contact"
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-full border border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 text-foreground text-xs md:text-sm font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center"
          >
            Contact
          </TransitionLink>
        </div>
      </div>

      {/* Kinetic Disciplines Ticker */}
      <div className="absolute bottom-5 sm:bottom-10 left-0 w-full overflow-hidden pointer-events-none z-[5] opacity-25">
        <div className="flex whitespace-nowrap animate-ticker">
          {[...content.footer.categories, ...content.footer.categories, ...content.footer.categories].map((discipline, i) => (
            <span key={i} className="text-xl sm:text-2xl md:text-4xl font-black uppercase tracking-tighter mx-6 sm:mx-8 text-foreground/30" style={{ WebkitTextStroke: "1px color-mix(in srgb, var(--foreground) 16%, transparent)" }}>
              {discipline}
            </span>
          ))}
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-ticker {
          animation: ticker 20s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-ticker {
            animation: none;
          }
        }
      `}} />
    </section>
  );
}
