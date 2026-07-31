import { siteConfig } from "@/lib/site.config";
import Reveal from "@/components/Reveal";

function ContactCard({
  icon,
  label,
  value,
  href,
  target,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  target?: string;
}) {
  return (
    <a
      href={href}
      target={target}
      rel={target ? "noopener noreferrer" : undefined}
      className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:border-gold hover:shadow-lg hover:shadow-gold/10"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-light text-gold-dark transition-colors group-hover:bg-gold group-hover:text-white">
        {icon}
      </span>
      <span className="mt-4 block text-sm text-zinc-500">{label}</span>
      <span className="mt-1 block font-display text-lg font-bold text-navy">
        {value}
      </span>
    </a>
  );
}

export default function Contact() {
  const {
    phoneDisplay,
    phoneTel,
    whatsapp,
    emailDisplay,
    emailHref,
    instagramDisplay,
    instagramHref,
  } = siteConfig.contact;

  return (
    <section id="kontak" className="bg-cream py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark">
            <span className="h-px w-10 bg-gold" />
            Kontak
            <span className="h-px w-10 bg-gold" />
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            Hubungi Kami
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            Butuh informasi harga atau mau pesan? Hubungi kami langsung.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal className="h-full">
            <ContactCard
              icon={
                <svg
                  aria-hidden="true"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              }
              label="Telepon"
              value={phoneDisplay}
              href={`tel:${phoneTel}`}
            />
          </Reveal>
          <Reveal delay={60} className="h-full">
            <ContactCard
              icon={
                <svg
                  aria-hidden="true"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 0 1-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              }
              label="WhatsApp"
              value="Chat WhatsApp"
              href={whatsapp}
              target="_blank"
            />
          </Reveal>
          <Reveal delay={120} className="h-full">
            <ContactCard
              icon={
                <svg
                  aria-hidden="true"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z"
                  />
                </svg>
              }
              label="Email"
              value={emailDisplay}
              href={emailHref}
            />
          </Reveal>
          <Reveal delay={180} className="h-full">
            <ContactCard
              icon={
                <svg
                  aria-hidden="true"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              }
              label="Instagram"
              value={instagramDisplay}
              href={instagramHref}
              target="_blank"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
