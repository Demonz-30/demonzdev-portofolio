import type { Metadata } from "next";
import { routeMetadata } from "@/lib/metadata";
import { CvDocument } from "@/components/cv/CvDocument";

export const metadata: Metadata = routeMetadata("/cv/", {
  title: "CV V4 — Muhammad Munir Alfaruq (DEMONZDEV)",
  description:
    "Evidence-based multi-page Curriculum Vitae of Muhammad Munir Alfaruq (DEMONZDEV) — Fullstack Engineer & Creative Technologist.",
  openGraph: {
    title: "CV V4 — Muhammad Munir Alfaruq (DEMONZDEV)",
    description:
      "Evidence-based multi-page Curriculum Vitae of Muhammad Munir Alfaruq (DEMONZDEV) — Fullstack Engineer & Creative Technologist.",
  },
});

export default function CvV4Page() {
  return (
    <main className="bg-background">
      <CvDocument />
    </main>
  );
}
