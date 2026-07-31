import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site.config";
import CtaLink from "@/components/CtaLink";

const navLinks = [
  { href: "#layanan", label: "Layanan" },
  { href: "#hasil", label: "Hasil" },
  { href: "#proses", label: "Cara Pesan" },
  { href: "#keunggulan", label: "Keunggulan" },
  { href: "#kontak", label: "Kontak" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-100 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="#top" className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt={`${siteConfig.name} logo`}
            width={36}
            height={36}
            unoptimized
            priority
            className="h-9 w-9 object-contain"
          />
          <span className="font-display text-xl font-bold tracking-tight text-navy">
            {siteConfig.name}
          </span>
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-zinc-600 transition-colors hover:text-gold-dark"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <CtaLink
          href={siteConfig.contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center rounded-full bg-gold px-5 text-sm font-semibold text-navy transition-colors hover:bg-gold-dark hover:text-white"
        >
          Order via WA
        </CtaLink>
      </nav>
    </header>
  );
}
