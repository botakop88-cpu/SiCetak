import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site.config";

export default function Footer() {
  const { contact, hours, address } = siteConfig;

  return (
    <footer className="bg-navy-dark text-zinc-400">
      <div className="grid grid-cols-4">
        <span className="h-1 bg-cyan" />
        <span className="h-1 bg-magenta" />
        <span className="h-1 bg-yellow" />
        <span className="h-1 bg-white/60" />
      </div>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="#top" className="flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt={`${siteConfig.name} logo`}
                width={36}
                height={36}
                unoptimized
                className="h-9 w-9 object-contain"
              />
              <span className="font-display text-xl font-bold tracking-tight text-white">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              {siteConfig.tagline}. {siteConfig.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Layanan
            </h3>
            <ul className="mt-4 space-y-2">
              {siteConfig.services.slice(0, 6).map((service) => (
                <li key={service.name}>
                  <Link
                    href="#layanan"
                    className="text-sm transition-colors hover:text-gold"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Kontak
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`tel:${contact.phoneTel}`}
                  className="text-sm transition-colors hover:text-gold"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={contact.emailHref}
                  className="text-sm transition-colors hover:text-gold"
                >
                  {contact.emailDisplay}
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-gold"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={contact.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-gold"
                >
                  Instagram ({contact.instagramDisplay})
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Jam Operasional
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                {hours.label}: {hours.value}
              </li>
              <li>{hours.sunday}</li>
              <li className="pt-2">
                <span className="block font-semibold text-zinc-300">
                  {address.label}
                </span>
                {address.value}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Semua hak
            dilindungi.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
