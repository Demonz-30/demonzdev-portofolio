import Image from "next/image";
import { assetPath } from "@/lib/paths";

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  imageSlot: string;
}

// Verified credentials only. Additional entries should be added once authentic
// certificate assets are available in /public/assets/certificates/.
const VERIFIED_CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-01",
    title: "Agent Mode: Optimalkan Workflow dan Produktivitas dengan Hermes AI",
    issuer: "IDwebTalks powered by IDwebhost",
    date: "November 27, 2026",
    category: "Webinar",
    imageSlot: "/assets/certificates/certificate-01.webp",
  },
];

export function Certificates() {
  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="py-20 md:py-28 px-6 md:px-12 bg-background border-t border-foreground/10 relative z-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-mono tracking-widest text-brand-purple-light uppercase mb-3 block">
              03.5 // CREDENTIALS &amp; CERTIFICATES
            </span>
            <h2
              id="certificates-heading"
              className="text-3xl md:text-5xl font-black tracking-tighter text-foreground uppercase"
            >
              CERTIFICATES
            </h2>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-brand-purple/40 bg-brand-purple/10 text-[11px] font-mono tracking-wider text-brand-purple-light uppercase w-fit">
            {String(VERIFIED_CERTIFICATES.length).padStart(2, "0")} VERIFIED CREDENTIAL{VERIFIED_CERTIFICATES.length === 1 ? "" : "S"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VERIFIED_CERTIFICATES.map((cert) => (
            <article
              key={cert.id}
              className="group rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-5 flex flex-col gap-4 transition-colors duration-300 hover:border-brand-purple/40"
            >
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-foreground/10 bg-surface relative">
                <Image
                  src={assetPath(cert.imageSlot)}
                  alt={`${cert.title} — ${cert.issuer}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-foreground-muted">
                  <span className="uppercase tracking-wider text-brand-purple-light">
                    {cert.category}
                  </span>
                  <span>{cert.date}</span>
                </div>
                <h3 className="text-base md:text-lg font-bold tracking-tight text-foreground">
                  {cert.title}
                </h3>
                <p className="text-xs md:text-sm text-foreground-muted font-light">
                  {cert.issuer}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
