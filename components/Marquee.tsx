const items = [
  "Cetak Foto",
  "Pas Foto",
  "Polaroid",
  "Pembesaran",
  "Buku Yasin",
  "Undangan",
  "Laminating",
  "Bingkai",
  "Edit Foto",
];

const colors = ["text-gold", "text-cyan", "text-yellow"];

export default function Marquee() {
  const loop = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-white/10 bg-navy-dark py-4">
      <div className="animate-marquee flex w-max items-center">
        {loop.map((item, i) => (
          <span key={i} className="flex items-center">
            <span
              className={`px-6 font-display text-lg font-semibold uppercase tracking-[0.25em] ${colors[i % colors.length]}`}
            >
              {item}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-white/40" />
          </span>
        ))}
        {loop.map((item, i) => (
          <span key={`b-${i}`} className="flex items-center" aria-hidden="true">
            <span
              className={`px-6 font-display text-lg font-semibold uppercase tracking-[0.25em] ${colors[i % colors.length]}`}
            >
              {item}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-white/40" />
          </span>
        ))}
      </div>
    </div>
  );
}
