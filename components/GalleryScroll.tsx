"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export default function GalleryScroll({
  children,
  className = "",
  autoplay = false,
  interval = 1000,
}: {
  children: ReactNode;
  className?: string;
  autoplay?: boolean;
  interval?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useRef({ down: false, startX: 0, scrollLeft: 0 });
  const paused = useRef(false);
  const animRef = useRef<number | null>(null);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countRef = useRef(0);
  const activeRef = useRef(0);
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(0);

  const stopAnimation = useCallback(() => {
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  }, []);

  const pauseFor = useCallback(
    (ms: number) => {
      stopAnimation();
      paused.current = true;
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      resumeTimer.current = setTimeout(() => {
        paused.current = false;
      }, ms);
    },
    [stopAnimation],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    countRef.current = el.children.length;
    setCount(countRef.current);
  }, []);

  function animateTo(el: HTMLDivElement, target: number, duration: number) {
    stopAnimation();
    const start = el.scrollLeft;
    const delta = target - start;
    if (Math.abs(delta) < 1) return;
    let firstNow: number | null = null;

    function frame(now: number) {
      if (firstNow === null) firstNow = now;
      const elapsed = now - firstNow;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.scrollLeft = start + delta * eased;
      if (progress < 1) {
        animRef.current = requestAnimationFrame(frame);
      } else {
        animRef.current = null;
      }
    }

    animRef.current = requestAnimationFrame(frame);
  }

  function positionFor(el: HTMLDivElement, index: number) {
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return 0;
    const n = Math.max(countRef.current - 1, 1);
    return Math.round((Math.min(index, countRef.current - 1) * maxScroll) / n);
  }

  function goToIndex(index: number, duration = 550, pauseMs?: number) {
    const el = ref.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    animateTo(el, positionFor(el, index), duration);
    if (pauseMs) pauseFor(pauseMs);
  }

  function stepBy(dir: 1 | -1) {
    const n = countRef.current;
    if (n <= 1) return;
    const next = (activeRef.current + dir + n) % n;
    goToIndex(next, 550, 3500);
  }

  function scrollToIndex(index: number) {
    goToIndex(index, 550, 3500);
  }

  useEffect(() => {
    if (!autoplay) return;

    const id = setInterval(() => {
      if (paused.current) return;
      const el = ref.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;
      const n = countRef.current;
      if (n <= 1) return;
      const next = (activeRef.current + 1) % n;
      const target = Math.round((next * maxScroll) / (n - 1));

      stopAnimation();
      const container: HTMLDivElement = el;
      const start = container.scrollLeft;
      const delta = target - start;
      if (Math.abs(delta) < 1) return;
      let firstNow: number | null = null;

      function frame(now: number) {
        if (firstNow === null) firstNow = now;
        const elapsed = now - firstNow;
        const progress = Math.min(elapsed / 750, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        container.scrollLeft = start + delta * eased;
        if (progress < 1) {
          animRef.current = requestAnimationFrame(frame);
        } else {
          animRef.current = null;
        }
      }

      animRef.current = requestAnimationFrame(frame);
    }, interval);

    return () => {
      clearInterval(id);
      stopAnimation();
    };
  }, [autoplay, interval, stopAnimation]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function onWheel() {
      pauseFor(1500);
    }

    el.addEventListener("wheel", onWheel);
    return () => {
      el.removeEventListener("wheel", onWheel);
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
    };
  }, [pauseFor]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const container: HTMLDivElement = el;

    function onScroll() {
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll <= 0) return;
      const n = countRef.current;
      if (n <= 1) return;
      const idx = Math.min(
        n - 1,
        Math.max(0, Math.round((container.scrollLeft / maxScroll) * (n - 1))),
      );
      activeRef.current = idx;
      setActive(idx);
    }

    container.addEventListener("scroll", onScroll);
    return () => container.removeEventListener("scroll", onScroll);
  }, []);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    stopAnimation();
    paused.current = true;
    state.current = { down: true, startX: e.pageX, scrollLeft: el.scrollLeft };
    el.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || !state.current.down) return;
    el.scrollLeft = state.current.scrollLeft - (e.pageX - state.current.startX);
  }

  function end() {
    state.current.down = false;
    paused.current = false;
  }

  return (
    <div className={`relative ${className}`}>
      <div
        ref={ref}
        onMouseEnter={() => {
          stopAnimation();
          paused.current = true;
        }}
        onMouseLeave={end}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={end}
        onPointerCancel={end}
        onDragStart={(e) => e.preventDefault()}
        className="flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto pb-2 select-none active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      <button
        type="button"
        onClick={() => stepBy(-1)}
        aria-label="Foto sebelumnya"
        className="absolute top-[42%] left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy shadow-lg shadow-navy/10 ring-1 ring-zinc-200 transition-all hover:bg-navy hover:text-white"
      >
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => stepBy(1)}
        aria-label="Foto berikutnya"
        className="absolute top-[42%] right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy shadow-lg shadow-navy/10 ring-1 ring-zinc-200 transition-all hover:bg-navy hover:text-white"
      >
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {count > 1 && (
        <div className="mt-5 flex items-center justify-center gap-2">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollToIndex(i)}
              aria-label={`Ke foto ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === active
                  ? "w-6 bg-gold"
                  : "w-2 bg-zinc-300 hover:bg-gold"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
