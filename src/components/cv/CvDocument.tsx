"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { assetPath } from "@/lib/paths";
import { institutionalCollaborations } from "@/data/testimonials";

type CvTheme = "dark" | "light";

const PROJECTS = [
  {
    title: "Demonz Coffee — Artisan Coffee Brand & Live Digital Showcase",
    role: "Brand Developer & Creative Technologist",
    status: "Live Showcase",
    tech: ["HTML5 / CSS3", "JavaScript", "Brand Architecture", "Commercial Photography"],
    summary:
      "Live artisanal coffee brand and ordering showcase combining local Lampung Robusta formulation, packaging design, commercial photography, and Shopee/WhatsApp ordering.",
    image: "/assets/photography/Creative/fotografi/16,9.webp",
    imageAlt: "Demonz Coffee product photography and origin collateral",
    link: "https://demonzdev.my.id",
  },
  {
    title: "Kitchen Ledger — PMMI Asrama POS & Inventory System",
    role: "Full-Stack Engineer",
    status: "Deployed / Internal",
    tech: ["TypeScript", "SQLite", "POS & Cashflow"],
    summary:
      "Point-of-sale, inventory tracking, and cashflow management system built for PMMI Asrama operations.",
    image: "/assets/projects/kitchen-ledger-hero.svg",
    imageAlt: "Kitchen Ledger — PMMI Asrama POS & Inventory System preview",
    link: "https://github.com/Demonz-30",
  },
  {
    title: "DEMONZDEV Portfolio v2 — Responsive Web Engineering Platform",
    role: "Full-Stack Developer & UI/UX Designer",
    status: "Live",
    tech: ["Next.js", "React 19", "TypeScript", "Tailwind CSS"],
    summary:
      "Static-exported portfolio platform showcasing software engineering, photography, videography, and brand design.",
    image: "/cv/portfolio-preview.png",
    imageAlt: "DEMONZDEV Portfolio v2 — Responsive Web Engineering Platform preview",
    link: "https://demonzdev.my.id",
  },
  {
    title: "AI Video Enhancement & Restoration Study",
    role: "Media Engineer",
    status: "Completed",
    tech: ["720p60 H.264 / VP8", "AI Upscaling", "Video Restoration"],
    summary:
      "Computational video restoration study evaluating upscaling, artifact reduction, and 60fps temporal smoothing on a 1280×720 H.264/VP8 output.",
    image: "/assets/photography/Creative/videography/ai-restoration-poster.webp",
    imageAlt: "AI Video Enhancement & Restoration Study — 720p60 restoration poster",
    link: "https://demonzdev.my.id",
  },
];

const COMPETENCIES = [
  {
    label: "Software & Web",
    value: "React 19, Next.js, Three.js, Python, FastAPI, TypeScript, SQLite, Android",
  },
  {
    label: "Visual Design",
    value:
      "Full brand manuals, vector identity suites, typography, large-format print (CMYK)",
  },
  {
    label: "Media & Cinematography",
    value:
      "High-frame-rate documentary production, commercial vertical reels, AI video restoration",
  },
  {
    label: "Photography",
    value:
      "Studio, architecture, photojournalism (Canon EOS 60D, Panasonic Lumix G7, Sony Alpha A6000)",
  },
];

const PHILOSOPHY = [
  "Technology provides the capability.",
  "Creativity provides the direction.",
  "Real-world utility provides the purpose.",
];

const LINKS = [
  { label: "Portfolio", value: "demonzdev.my.id", href: "https://demonzdev.my.id" },
  { label: "Email", value: "muhammadmuniralfaruq@gmail.com", href: "mailto:muhammadmuniralfaruq@gmail.com" },
  { label: "GitHub", value: "github.com/Demonz-30", href: "https://github.com/Demonz-30" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/muhammad-munir-alfaruq",
    href: "https://www.linkedin.com/in/muhammad-munir-alfaruq-283b0b367/",
  },
];

const ARCHIVE_SCOPE = [
  { count: "47", label: "Photography Works", note: "Commercial, architecture, sports, community & documentary" },
  { count: "04", label: "Motion Works", note: "Documentary, industrial field capture & computational restoration" },
  { count: "05", label: "Graphic Design Works", note: "Brand systems, large-format print & publication" },
  { count: "21", label: "Vibe Coding Records", note: "AI-assisted engineering process photography & clips" },
];

function PageLabel({ index }: { index: number }) {
  return (
    <div className="flex items-center justify-between border-b border-[color:var(--cv-border)] pb-4 mb-8 font-mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--cv-muted)]">
      <span className="text-[color:var(--cv-accent)]">CV V4 // Muhammad Munir Alfaruq</span>
      <span>
        Page {String(index).padStart(2, "0")} / 03
      </span>
    </div>
  );
}

function Sheet({ page, children }: { page: number; children: React.ReactNode }) {
  return (
    <section
      aria-label={`CV Page ${page}`}
      className="cv-sheet relative mx-auto w-full max-w-[860px] overflow-hidden rounded-2xl border border-[color:var(--cv-border)] bg-[var(--cv-sheet)] px-5 py-7 shadow-2xl sm:px-9 sm:py-9 md:px-12 md:py-11"
    >
      <PageLabel index={page} />
      {children}
      <div className="mt-10 flex items-center justify-between border-t border-[color:var(--cv-border)] pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--cv-muted)]">
        <span>Evidence-based CV · Verified portfolio data</span>
        <span>17 December 2026 · {String(page).padStart(2, "0")}/03</span>
      </div>
    </section>
  );
}

export function CvDocument() {
  const [theme, setTheme] = useState<CvTheme>("dark");

  useEffect(() => {
    const restore = window.setTimeout(() => {
      try {
        const stored = window.localStorage.getItem("cv-theme");
        if (stored === "light" || stored === "dark") {
          setTheme(stored);
        }
      } catch {
        // localStorage may be unavailable in private mode; dark default still works.
      }
    }, 0);
    return () => window.clearTimeout(restore);
  }, []);

  const toggleTheme = () => {
    setTheme((current) => {
      const next: CvTheme = current === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem("cv-theme", next);
      } catch {}
      return next;
    });
  };

  return (
    <div
      data-cv-theme={theme}
      className="cv-doc min-h-screen bg-[var(--cv-bg)] px-4 pb-24 pt-28 text-[color:var(--cv-text)] transition-colors duration-300 sm:px-6 md:pt-36"
    >
      <div className="mx-auto mb-8 flex w-full max-w-[860px] flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.24em] text-[color:var(--cv-accent)]">
            Curriculum Vitae // Multi-Page Edition
          </span>
          <h1 className="text-3xl font-black uppercase tracking-tighter sm:text-5xl">
            Muhammad Munir Alfaruq
          </h1>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[color:var(--cv-muted)] sm:text-sm">
            DEMONZDEV · Fullstack Engineer &amp; Creative Technologist
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 print:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={theme === "light"}
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--cv-border)] bg-[var(--cv-panel)] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[color:var(--cv-text)] transition-colors hover:border-[color:var(--cv-accent)]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[color:var(--cv-accent)]"
            />
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
          <a
            href={assetPath("/cv/DEMONZDEV_CV_V4.pdf")}
            download="DEMONZDEV_CV_V4.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-brand-purple px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-white shadow-lg shadow-brand-purple/25 transition-colors hover:bg-brand-purple-light"
          >
            Download PDF (V4)
          </a>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[860px] flex-col gap-10 md:gap-14">
        {/* PAGE 01 — Profile, Competencies, Certification */}
        <Sheet page={1}>
          <header className="cv-header relative mb-8 overflow-hidden rounded-xl border border-white/10 bg-[linear-gradient(135deg,#0d0618_0%,#1a0b33_55%,#2a1052_100%)] p-5 text-white sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand-purple/30 blur-3xl"
            />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-white/20 bg-black/40 sm:h-24 sm:w-24">
                  <Image
                    src={assetPath("/cv/profile.png")}
                    alt="Muhammad Munir Alfaruq (DEMONZDEV)"
                    fill
                    sizes="96px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div>
                  <span className="mb-2 inline-block rounded-full border border-brand-purple-light/40 bg-brand-purple/20 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-purple-100">
                    Fullstack Engineer &amp; Creative Technologist
                  </span>
                  <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                    Muhammad Munir Alfaruq
                  </h2>
                  <p className="mt-1 font-mono text-xs text-purple-200">
                    DEMONZDEV · Indonesia / Remote Worldwide
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-1.5 font-mono text-[11px] text-purple-100/90 sm:text-right sm:text-xs">
                <a href="https://demonzdev.my.id" className="hover:text-white hover:underline">
                  demonzdev.my.id
                </a>
                <a
                  href="mailto:muhammadmuniralfaruq@gmail.com"
                  className="hover:text-white hover:underline"
                >
                  muhammadmuniralfaruq@gmail.com
                </a>
                <a href="https://github.com/Demonz-30" className="hover:text-white hover:underline">
                  github.com/Demonz-30
                </a>
                <a
                  href="https://www.linkedin.com/in/muhammad-munir-alfaruq-283b0b367/"
                  className="hover:text-white hover:underline"
                >
                  linkedin.com/in/muhammad-munir-alfaruq
                </a>
              </div>
            </div>
          </header>

          <div className="space-y-8">
            <div>
              <h2 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[color:var(--cv-accent)]">
                01 // Executive Profile
              </h2>
              <p className="text-sm leading-relaxed text-[color:var(--cv-soft)] sm:text-[15px]">
                Multidisciplinary engineer with proven experience bridging modern software
                development (React, Next.js, Three.js, Python, TypeScript) and high-end creative
                production (Cinematography, Brand Systems, Commercial Photography).
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[color:var(--cv-accent)]">
                02 // Core Competencies
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {COMPETENCIES.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[color:var(--cv-border)] bg-[var(--cv-panel)] p-4"
                  >
                    <h3 className="text-sm font-bold text-[color:var(--cv-text)]">{item.label}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[color:var(--cv-soft)]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[color:var(--cv-accent)]">
                03 // Certifications &amp; Continuous Learning
              </h2>
              <div className="rounded-xl border border-[color:var(--cv-border)] bg-[var(--cv-panel)] p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-[color:var(--cv-text)] sm:text-base">
                    Agent Mode: Optimalkan Workflow dan Produktivitas dengan Hermes AI
                  </h3>
                  <span className="font-mono text-[11px] text-[color:var(--cv-muted)]">
                    27 November 2026
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[color:var(--cv-muted)]">
                  IDwebTalks powered by IDwebhost · Certificate No.{" "}
                  <span className="font-mono">011/IDWEBTALKS-I/XI/2026</span>
                </p>
              </div>
            </div>

            <div>
              <h2 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[color:var(--cv-accent)]">
                04 // Operating Philosophy
              </h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {PHILOSOPHY.map((line, i) => (
                  <div
                    key={line}
                    className="rounded-xl border border-[color:var(--cv-border)] bg-[var(--cv-panel)] p-4"
                  >
                    <span className="font-mono text-[11px] font-bold text-[color:var(--cv-accent)]">
                      0{i + 1}
                    </span>
                    <p className="mt-2 text-xs leading-relaxed text-[color:var(--cv-soft)]">{line}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Sheet>

        {/* PAGE 02 — Selected Projects */}
        <Sheet page={2}>
          <div className="mb-6">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[color:var(--cv-accent)]">
              05 // Selected Projects (Evidence-Based)
            </span>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[color:var(--cv-muted)] sm:text-sm">
              Four shipped or documented builds demonstrating full-stack engineering, product
              design, brand systems, and computational media work.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="break-inside-avoid overflow-hidden rounded-xl border border-[color:var(--cv-border)] bg-[var(--cv-panel)]"
              >
                <div className="relative aspect-[16/9] w-full border-b border-[color:var(--cv-border)] bg-black/40">
                  <Image
                    src={assetPath(project.image)}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 640px) 90vw, 380px"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold leading-snug text-[color:var(--cv-text)]">
                      {project.title}
                    </h3>
                    <span className="shrink-0 rounded-full border border-[color:var(--cv-border)] bg-[var(--cv-chip)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[color:var(--cv-accent)]">
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[color:var(--cv-muted)]">
                    {project.role}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[color:var(--cv-soft)]">
                    {project.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[color:var(--cv-border)] bg-[var(--cv-sheet)] px-2 py-0.5 font-mono text-[9px] text-[color:var(--cv-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Sheet>

        {/* PAGE 03 — Collaboration, Creative Scope, Links */}
        <Sheet page={3}>
          <div className="space-y-8">
            <div>
              <h2 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[color:var(--cv-accent)]">
                06 // Institutional Collaboration &amp; Verified Deliverables
              </h2>
              <div className="space-y-3">
                {institutionalCollaborations.map((item, index) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-[color:var(--cv-border)] bg-[var(--cv-panel)] p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-[color:var(--cv-text)] sm:text-base">
                          {item.organization}
                        </h3>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[color:var(--cv-accent)]">
                          {item.role}
                        </p>
                      </div>
                      <span className="rounded-full border border-[color:var(--cv-border)] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[color:var(--cv-muted)]">
                        0{index + 1} · {item.attribution}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[color:var(--cv-soft)]">
                      {item.context}
                    </p>
                    <ul className="mt-3 space-y-1.5 border-t border-[color:var(--cv-border)] pt-3">
                      {item.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[color:var(--cv-soft)]"
                        >
                          <span aria-hidden="true" className="mt-0.5 text-[color:var(--cv-accent)]">
                            ›
                          </span>
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[color:var(--cv-accent)]">
                07 // Creative Archive Scope
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {ARCHIVE_SCOPE.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[color:var(--cv-border)] bg-[var(--cv-panel)] p-4"
                  >
                    <span className="font-mono text-2xl font-black text-[color:var(--cv-accent)]">
                      {item.count}
                    </span>
                    <h3 className="mt-1 text-xs font-bold uppercase tracking-wide text-[color:var(--cv-text)]">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-[color:var(--cv-muted)]">
                      {item.note}
                    </p>
                  </div>
                ))}
                <div className="rounded-xl border border-brand-purple/30 bg-[var(--cv-chip)] p-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--cv-accent)]">
                    Portfolio
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-[color:var(--cv-soft)]">
                    Selected software engineering case studies, creative archive, and an
                    interactive experiments playground at demonzdev.my.id.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[color:var(--cv-accent)]">
                08 // Selected Links
              </h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[color:var(--cv-border)] bg-[var(--cv-panel)] px-4 py-2.5 font-mono text-[11px] transition-colors hover:border-[color:var(--cv-accent)]"
                  >
                    <span className="uppercase tracking-wider text-[color:var(--cv-muted)]">
                      {link.label}
                    </span>
                    <span className="truncate text-[color:var(--cv-soft)]">{link.value}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Sheet>
      </div>
    </div>
  );
}
