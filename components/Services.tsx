import Link from "next/link";
import { siteConfig, type Service } from "@/lib/site.config";
import Reveal from "@/components/Reveal";

function ServiceIcon({ name }: { name: string }) {
  const className = "h-6 w-6";
  const stroke = {
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;

  switch (name) {
    case "Cetak Foto / Pas Foto":
      return (
        <svg {...stroke} className={className}>
          <path d="M3 9a2 2 0 0 1 2-2h.93a2 2 0 0 0 1.664-.89l.812-1.22A2 2 0 0 1 10.07 4h3.86a2 2 0 0 1 1.664.89l.812 1.22A2 2 0 0 0 18.07 7H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      );
    case "Cetak Polaroid":
      return (
        <svg {...stroke} className={className}>
          <rect x="4" y="4" width="16" height="20" rx="2" />
          <rect x="7" y="7" width="10" height="9" rx="1" />
          <path d="M9 19h6" />
        </svg>
      );
    case "Cetak Pembesaran":
      return (
        <svg {...stroke} className={className}>
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
          <path d="M8 11h6M11 8v6" />
        </svg>
      );
    case "Cetak Buku Yasin":
      return (
        <svg {...stroke} className={className}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
          <path d="M9 8h7M9 12h5" />
        </svg>
      );
    case "Undangan + Keplek":
      return (
        <svg {...stroke} className={className}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </svg>
      );
    case "Laminating Foto":
      return (
        <svg {...stroke} className={className}>
          <path d="M12 2 3 7v10l9 5 9-5V7Z" />
          <path d="M3 7l9 5 9-5M12 12v10" />
        </svg>
      );
    case "Bingkai Foto":
      return (
        <svg {...stroke} className={className}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <rect x="8" y="8" width="8" height="8" rx="1" />
          <path d="M3 3l5 5M21 3l-5 5M3 21l5-5M21 21l-5-5" />
        </svg>
      );
    case "Jasa Edit Foto":
      return (
        <svg {...stroke} className={className}>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    default:
      return (
        <svg {...stroke} className={className}>
          <path d="M5 13l4 4L19 7" />
        </svg>
      );
  }
}

export default function Services({ services }: { services: readonly Service[] }) {
  return (
    <section id="layanan" className="bg-cream py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark">
            <span className="h-px w-10 bg-gold" />
            Layanan Kami
            <span className="h-px w-10 bg-gold" />
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            Semua Kebutuhan Cetak Anda
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            Delapan layanan dalam satu tempat. Pilih yang Anda butuhkan, pesan
            langsung via WhatsApp.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.name} delay={i * 40} className="h-full">
              <Link
                href={siteConfig.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:border-gold hover:shadow-lg hover:shadow-gold/10"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-light text-gold-dark transition-colors group-hover:bg-gold group-hover:text-white">
                  <ServiceIcon name={service.name} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy">
                  {service.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark">
                  Pesan
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
