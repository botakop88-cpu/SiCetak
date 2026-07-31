import Link from "next/link";
import { siteConfig } from "@/lib/site.config";
import Reveal from "@/components/Reveal";
import CtaLink from "@/components/CtaLink";

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-navy-dark text-white">
      <div className="grid grid-cols-4">
        <span className="h-1 bg-cyan" />
        <span className="h-1 bg-magenta" />
        <span className="h-1 bg-yellow" />
        <span className="h-1 bg-white/50" />
      </div>
      <div className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
        <Reveal>
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-10 bg-gold" />
            Konsultasi Gratis
            <span className="h-px w-10 bg-gold" />
          </span>
          <h2 className="mt-6 font-display text-5xl font-bold tracking-tight sm:text-6xl">
            Siap <span className="italic text-gold">Cetak?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
            Hubungi kami sekarang untuk konsultasi harga dan estimasi waktu
            pengerjaan.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaLink
              href={siteConfig.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center rounded-full bg-gold px-9 text-base font-semibold text-navy shadow-lg shadow-gold/25 transition-all hover:bg-gold-dark hover:text-white"
            >
              Chat WhatsApp
            </CtaLink>
            <Link
              href={siteConfig.contact.instagramDm}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center rounded-full border border-white/25 px-9 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              <svg
                aria-hidden="true"
                className="mr-2 h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
              Inbox Instagram
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
