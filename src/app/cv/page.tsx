import Image from "next/image";
import type { Metadata } from "next";
import { routeMetadata } from "@/lib/metadata";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = routeMetadata("/cv/", {
  title: "CV V4 — Muhammad Munir Alfaruq (DEMONZDEV)",
  description:
    "Evidence-based Curriculum Vitae of Muhammad Munir Alfaruq (DEMONZDEV) — Fullstack Engineer & Creative Technologist.",
  openGraph: {
    title: "CV V4 — Muhammad Munir Alfaruq (DEMONZDEV)",
    description:
      "Evidence-based Curriculum Vitae of Muhammad Munir Alfaruq (DEMONZDEV) — Fullstack Engineer & Creative Technologist.",
  },
});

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

export default function CvV4Page() {
  return (
    <main className="min-h-screen bg-white text-slate-900 print:bg-white">
      <div className="mx-auto max-w-4xl px-6 py-12 print:max-w-none print:px-0 print:py-0">
        {/* Header */}
        <header className="flex flex-col gap-6 border-b border-slate-200 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <Image
              src={assetPath("/cv/profile.png")}
              alt="Muhammad Munir Alfaruq (DEMONZDEV)"
              width={88}
              height={88}
              className="h-22 w-22 rounded-full border border-slate-200 object-cover"
            />
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Muhammad Munir Alfaruq
              </h1>
              <p className="mt-1 font-mono text-sm text-blue-600">
                DEMONZDEV · Fullstack Engineer &amp; Creative Technologist
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Indonesia / Remote Worldwide
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-1 text-sm text-slate-600 sm:text-right">
            <a
              href="https://demonzdev.my.id"
              className="hover:text-blue-600 hover:underline"
            >
              demonzdev.my.id
            </a>
            <a
              href="mailto:muhammadmuniralfaruq@gmail.com"
              className="hover:text-blue-600 hover:underline"
            >
              muhammadmuniralfaruq@gmail.com
            </a>
            <a
              href="https://github.com/Demonz-30"
              className="hover:text-blue-600 hover:underline"
            >
              github.com/Demonz-30
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-munir-alfaruq-283b0b367/"
              className="hover:text-blue-600 hover:underline"
            >
              linkedin.com/in/muhammad-munir-alfaruq
            </a>
            <a
              href={assetPath("/cv/DEMONZDEV_CV_V4.pdf")}
              download="DEMONZDEV_CV_V4.pdf"
              className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 hover:underline print:hidden"
            >
              Download CV PDF (V4)
            </a>
          </div>
        </header>

        {/* Executive Profile */}
        <section className="mt-8 border-b border-slate-200 pb-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Executive Profile
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Multidisciplinary engineer with proven experience bridging modern
            software development (React, Next.js, Three.js, Python, TypeScript)
            and high-end creative production (Cinematography, Brand Systems,
            Commercial Photography).
          </p>
        </section>

        {/* Selected Projects */}
        <section className="mt-8 border-b border-slate-200 pb-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Selected Projects (Evidence-Based)
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="break-inside-avoid overflow-hidden rounded-lg border border-slate-200 bg-slate-50"
              >
                <Image
                  src={assetPath(project.image)}
                  alt={project.imageAlt}
                  width={1280}
                  height={720}
                  className="aspect-video w-full border-b border-slate-200 bg-white object-cover"
                />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {project.title}
                    </h3>
                    <span className="shrink-0 rounded bg-blue-50 px-2 py-0.5 font-mono text-[11px] text-blue-700">
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    {project.role}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    {project.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="mt-8 border-b border-slate-200 pb-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Certifications &amp; Continuous Learning
          </h2>
          <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900">
                Agent Mode: Optimalkan Workflow dan Produktivitas dengan Hermes AI
              </h3>
              <span className="font-mono text-xs text-slate-500">
                27 November 2026
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              IDwebTalks powered by IDwebhost · Certificate No.{" "}
              <span className="font-mono">011/IDWEBTALKS-I/XI/2026</span>
            </p>
          </div>
        </section>

        {/* Core Competencies */}
        <section className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Core Competencies
          </h2>
          <dl className="mt-3 grid gap-3 text-xs text-slate-700 sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-slate-900">Software &amp; Web</dt>
              <dd className="mt-0.5">
                React 19, Next.js, Three.js, Python, FastAPI, TypeScript, SQLite,
                Android
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Visual Design</dt>
              <dd className="mt-0.5">
                Full brand manuals, vector identity suites, typography,
                large-format print (CMYK)
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">
                Media &amp; Cinematography
              </dt>
              <dd className="mt-0.5">
                High-frame-rate documentary production, commercial vertical
                reels, AI video restoration
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Photography</dt>
              <dd className="mt-0.5">
                Studio, architecture, photojournalism (Canon EOS 60D, Panasonic
                Lumix G7, Sony Alpha A6000)
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}
