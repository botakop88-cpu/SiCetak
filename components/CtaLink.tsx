"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

const COLORS = ["#04b2d9", "#d9048e", "#f2cb05", "#131417"];

function fireConfetti(originEl: HTMLElement) {
  const layer = document.createElement("div");
  layer.className =
    "pointer-events-none fixed inset-0 z-[120] overflow-hidden";
  document.body.appendChild(layer);

  const rect = originEl.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  const pieces: HTMLElement[] = [];
  const count = 140;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    const size = Math.random() * 8 + 4;
    piece.style.cssText = [
      `position:absolute`,
      `left:${originX}px`,
      `top:${originY}px`,
      `width:${size}px`,
      `height:${size * (Math.random() > 0.5 ? 1 : 0.6)}px`,
      `background:${COLORS[i % COLORS.length]}`,
      `border-radius:${Math.random() > 0.6 ? "9999px" : "2px"}`,
      "will-change:transform,opacity",
    ].join(";");
    layer.appendChild(piece);
    pieces.push(piece);
  }

  const angle = -Math.PI / 2;
  const duration = 2600;
  const startTime = performance.now();

  function frame(now: number) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    pieces.forEach((piece) => {
      const speed = 6 + Math.random() * 8;
      const spread = (Math.random() - 0.5) * Math.PI * 0.9;
      const a = angle + spread;
      const dist = speed * progress * 90;
      const x = Math.cos(a) * dist;
      const y = Math.sin(a) * dist + 150 * progress * progress;
      const rot = (Math.random() - 0.5) * 720 * progress;
      piece.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg)`;
      piece.style.opacity = String(1 - progress);
    });
    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      layer.remove();
    }
  }

  requestAnimationFrame(frame);
}

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
};

export default function CtaLink({ href, children, ...rest }: Props) {
  return (
    <Link
      href={href}
      onClick={(e) => fireConfetti(e.currentTarget)}
      {...rest}
    >
      {children}
    </Link>
  );
}
