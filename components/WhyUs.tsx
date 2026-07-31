import Link from "next/link";
import { siteConfig, type Feature } from "@/lib/site.config";
import Reveal from "@/components/Reveal";

const featureIcons = [
  <path
    key="quality"
    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
  />,
  <path
    key="price"
    d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3"
  />,
  <path
    key="fast"
    d="M3.75 13.5 10.5 19.5a1.5 1.5 0 0 0 2.25-.187L19.5 11.25A2.25 2.25 0 0 0 21 9.75V4.5a.75.75 0 0 0-.75-.75h-5.25a2.25 2.25 0 0 0-1.5.563L3.75 12a1.5 1.5 0 0 0 0 1.5ZM12.75 9.75 18.75 3.75M15 5.25a.375.375 0 1 0 0 .75.375.375 0 0 0 0-.75Z"
  />,
  <path
    key="choices"
    d="M9 9h.01M15 9h.01M9 12h.01M15 12h.01M9 15h.01M15 15h.01M12 2.25c5.52 0 10 3.61 10 8.25 0 4.64-4.48 8.25-10 8.25a10.9 10.9 0 0 1-2.36-.27L3.75 21l1.77-3.93C4.18 15.83 2 13.71 2 10.5 2 5.86 6.48 2.25 12 2.25Z"
  />,
  <path
    key="custom"
    d="m11.25 6.75-7.5 7.5v3h3l7.5-7.5m-3-3 1.5 1.5 2.25-2.25-1.5-1.5m1.5 1.5 1.5 1.5 5.25-5.25-1.5-1.5-5.25 5.25Z"
  />,
  <path
    key="friendly"
    d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 21a7.5 7.5 0 0 1 15 0"
  />,
];

export default function WhyUs({
  features,
}: {
  features: readonly Feature[];
}) {
  return (
    <section id="keunggulan" className="bg-white py-24">
      <div className="mx-auto max-w-6xl gap-12 px-4 sm:px-6 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark">
              <span className="h-px w-10 bg-gold" />
              Keunggulan
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              Kenapa Pilih {siteConfig.name}?
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-600">
              Kami berkomitmen memberikan hasil terbaik untuk setiap pesanan
              Anda.
            </p>
            <Link
              href="#kontak"
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full border border-navy px-7 text-base font-semibold text-navy transition-all hover:bg-navy hover:text-white"
            >
              Hubungi Kami
            </Link>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-0">
          {features.map((feature, i) => (
            <li key={feature.title}>
              <Reveal delay={i * 40} className="h-full">
                <div className="h-full rounded-2xl border border-zinc-200 bg-cream p-6 transition-colors hover:border-gold">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-light text-gold-dark">
                    <svg
                      aria-hidden="true"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.6}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {featureIcons[i % featureIcons.length]}
                    </svg>
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
