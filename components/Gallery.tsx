import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site.config";
import Reveal from "@/components/Reveal";
import GalleryScroll from "@/components/GalleryScroll";
import TiltCard from "@/components/TiltCard";

const items = [
  {
    src: "/photos/pasfoto2.png",
    alt: "Contoh hasil cetak pas foto",
    label: "Pas Foto",
    note: "Ukuran 2x3 – 12R",
  },
  {
    src: "/photos/polaroid.png",
    alt: "Contoh hasil cetak polaroid",
    label: "Polaroid",
    note: "Bingkai putih klasik",
  },
  {
    src: "/photos/undangan.png",
    alt: "Contoh hasil cetak undangan",
    label: "Undangan + Keplek",
    note: "Desain eksklusif",
  },
  {
    src: "/photos/gallery4.png",
    alt: "Contoh hasil cetak foto",
    label: "Cetak Foto",
    note: "Warna akurat & tajam",
  },
];

export default function Gallery() {
  return (
    <section id="hasil" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark">
            <span className="h-px w-10 bg-gold" />
            Hasil Cetak
            <span className="h-px w-10 bg-gold" />
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            Bukti Kualitas Kami
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            Contoh hasil cetakan asli dari {siteConfig.name}. Warna akurat,
            tajam, dan sesuai pesanan.
          </p>
        </Reveal>

        <GalleryScroll autoplay className="-mx-4 mt-14 px-4 sm:mx-0 sm:px-0">
          {items.map((item, i) => (
            <Reveal
              key={item.label}
              delay={i * 120}
              className="w-[85%] flex-none snap-center sm:w-[45%] lg:w-[31.5%]"
            >
              <TiltCard maxTilt={5} scale={1.02} className="h-full">
                <div className="group h-full rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm transition-all hover:shadow-xl hover:shadow-navy/10">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-50">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={600}
                    height={450}
                    unoptimized
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-end justify-between gap-3 px-1 pt-4 pb-1">
                  <p className="font-display text-lg font-bold text-navy">
                    {item.label}
                  </p>
                  <p className="text-xs uppercase tracking-wider text-zinc-500">
                    {item.note}
                  </p>
                </div>
              </div>
              </TiltCard>
            </Reveal>
          ))}
        </GalleryScroll>

        <Reveal className="mt-10 text-center">
          <Link
            href={siteConfig.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border-b-2 border-gold pb-1 font-display text-lg font-bold text-navy transition-colors hover:text-gold-dark"
          >
            Mau hasil seperti ini?
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
