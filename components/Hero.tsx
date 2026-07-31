import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site.config";
import CtaLink from "@/components/CtaLink";
import Parallax from "@/components/Parallax";
import Counter from "@/components/Counter";

const stats = [
  { to: 8, suffix: "+", label: "Jenis Layanan" },
  { to: 100, suffix: "%", label: "Kualitas Cetak" },
  { to: 24, suffix: "/7", label: "Via WhatsApp" },
];

export default function Hero() {
  return (
    <section id="top" className="bg-white text-foreground">
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:pt-24">
        <div className="grid items-center gap-14 pb-10 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark">
              <span className="h-px w-10 bg-gold" />
              Percetakan Foto &amp; Dokumen
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-navy sm:text-6xl lg:text-7xl">
              Cetak Kenangan{" "}
              <span className="relative inline-block italic text-gold">
                Anda
                <span className="absolute -bottom-1 left-0 h-1 w-full rounded bg-yellow/70" />
              </span>{" "}
              dengan Kualitas Terbaik
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-zinc-600 lg:mx-0">
              {siteConfig.tagline}. Dari pas foto hingga undangan — hasil tajam
              dan warna akurat untuk setiap momen Anda.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Link
                href="#layanan"
                className="inline-flex h-13 items-center justify-center rounded-full bg-gold px-8 text-base font-semibold text-navy shadow-lg shadow-gold/25 transition-all hover:bg-gold-dark hover:text-white"
              >
                Lihat Layanan
              </Link>
              <CtaLink
                href={siteConfig.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center rounded-full border border-zinc-300 px-8 text-base font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
              >
                Order via WhatsApp
              </CtaLink>
            </div>
            <div className="mt-12 flex items-center justify-center gap-12 lg:justify-start">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="font-display text-4xl font-bold text-navy">
                    <Counter to={stat.to} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md pb-8 lg:max-w-none">
            <Parallax speed={0.12}>
              <div className="overflow-hidden rounded-3xl shadow-2xl shadow-navy/10 ring-1 ring-zinc-100">
                <Image
                  src="/photos/hero-main.png"
                  alt="Contoh hasil cetak pas foto"
                  width={800}
                  height={640}
                  unoptimized
                  priority
                  className="aspect-[5/4] w-full object-cover"
                />
              </div>
            </Parallax>
            <Parallax
              speed={0.28}
              className="absolute -bottom-2 -left-4 z-10 w-44 sm:-left-8"
            >
              <div className="animate-float rounded-2xl bg-white p-2 shadow-xl shadow-navy/10">
                <Image
                  src="/photos/hero-small.png"
                  alt="Contoh hasil cetak pas foto"
                  width={400}
                  height={267}
                  unoptimized
                  loading="lazy"
                  className="aspect-[3/2] w-full rounded-xl object-cover"
                />
                <p className="py-1.5 text-center font-display text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                  Pas Foto
                </p>
              </div>
            </Parallax>
            <div className="absolute -top-4 right-4 flex items-center gap-2 rounded-full bg-gold-light px-4 py-2 text-xs font-semibold text-gold-dark">
              <span className="h-2 w-2 rounded-full bg-gold" />
              Kualitas 100%
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-4 px-4 sm:px-6">
        <span className="h-1 bg-cyan" />
        <span className="h-1 bg-magenta" />
        <span className="h-1 bg-yellow" />
        <span className="h-1 bg-navy" />
      </div>
    </section>
  );
}
