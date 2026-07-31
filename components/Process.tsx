import Link from "next/link";
import { siteConfig } from "@/lib/site.config";
import Reveal from "@/components/Reveal";

const steps = [
  {
    title: "Konsultasi",
    description:
      "Hubungi kami via WhatsApp atau telepon, sampaikan kebutuhan dan ukuran cetakan Anda.",
  },
  {
    title: "Kami Cetak",
    description:
      "Kami proses pesanan Anda dengan kualitas terbaik dan warna yang akurat.",
  },
  {
    title: "Selesai & Diantar",
    description:
      "Pesanan siap diambil atau dikirim sesuai kesepakatan. Anda tinggal menikmati hasilnya.",
  },
];

export default function Process() {
  return (
    <section id="proses" className="bg-cream py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark">
            <span className="h-px w-10 bg-gold" />
            Cara Pemesanan
            <span className="h-px w-10 bg-gold" />
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            Mudah, Cepat, Tepat
          </h2>
        </Reveal>

        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <div className="absolute inset-x-16 top-6 hidden border-t border-dashed border-zinc-300 md:block" />
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 120}>
              <div className="relative flex flex-col items-center text-center">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-white font-display text-lg font-bold text-gold-dark">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold text-navy">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-600">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <Link
            href={siteConfig.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-13 items-center justify-center rounded-full bg-navy px-9 text-base font-semibold text-white transition-all hover:bg-gold hover:text-navy"
          >
            Mulai Pesan Sekarang
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
