"use client";

import { useEffect, useRef } from "react";
import { useActiveSection, type SectionId } from "@/lib/useActiveSection";

// 🎨 Page colour + blob colour for each section
const palette: Record<SectionId, { bg: string; blob: string; blob2: string }> = {
  top: { bg: "#efe9ff", blob: "#c9b8ff", blob2: "#ffc6d9" },
  about: { bg: "#ffece4", blob: "#ffc9b4", blob2: "#ffe08a" },
  skills: { bg: "#e1f3ff", blob: "#a9dcff", blob2: "#c9b8ff" },
  experience: { bg: "#fff3d3", blob: "#ffe08a", blob2: "#ffc9b4" },
  projects: { bg: "#ffe4f0", blob: "#ffb3d1", blob2: "#a9dcff" },
  contact: { bg: "#ebe5ff", blob: "#c6b6ff", blob2: "#ffb3d1" },
};

// ⭐ Floating stickers: shape, colour, x position (%), y position (%), scroll speed
type Kind = "star" | "heart" | "spark" | "cloud" | "db" | "ring" | "text";
const stickers: { kind: Kind; color: string; x: number; y: number; speed: number; text?: string }[] = [
  { kind: "star", color: "#ffd66b", x: 8, y: 18, speed: 0.25 },
  { kind: "heart", color: "#ff8fb1", x: 90, y: 24, speed: 0.4 },
  { kind: "text", color: "#7b5cff", x: 4, y: 60, speed: 0.15, text: "{ }" },
  { kind: "cloud", color: "#ffffff", x: 72, y: 8, speed: 0.12 },
  { kind: "db", color: "#b9a2ff", x: 93, y: 66, speed: 0.3 },
  { kind: "spark", color: "#7b5cff", x: 42, y: 12, speed: 0.5 },
  { kind: "ring", color: "#8fd8ff", x: 6, y: 88, speed: 0.35 },
  { kind: "text", color: "#ff6f9c", x: 80, y: 90, speed: 0.2, text: "</>" },
  { kind: "spark", color: "#ff8fb1", x: 58, y: 78, speed: 0.45 },
  { kind: "heart", color: "#ffd66b", x: 30, y: 94, speed: 0.3 },
  { kind: "cloud", color: "#ffffffcc", x: 22, y: 40, speed: 0.08 },
  { kind: "star", color: "#8fd8ff", x: 64, y: 46, speed: 0.38 },
  { kind: "text", color: "#2aa3e0", x: 48, y: 58, speed: 0.22, text: "SELECT *" },
  { kind: "text", color: "#1d9a6c", x: 84, y: 42, speed: 0.28, text: "200 OK" },
];

function Shape({ kind, color, text }: { kind: Kind; color: string; text?: string }) {
  switch (kind) {
    case "star":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24">
          <path d="M12 2l2.6 6.6L21 9.3l-5 4.4 1.5 6.8L12 17l-5.5 3.5L8 13.7 3 9.3l6.4-.7z" fill={color} />
        </svg>
      );
    case "heart":
      return (
        <svg width="30" height="30" viewBox="0 0 24 24">
          <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.2 0 3.6 1.3 5.2 3.2 1.6-1.9 3-3.2 5.2-3.2 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z" fill={color} />
        </svg>
      );
    case "spark":
      return (
        <svg width="28" height="28" viewBox="0 0 24 24">
          <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill={color} />
        </svg>
      );
    case "cloud":
      return (
        <svg width="64" height="40" viewBox="0 0 64 40">
          <path d="M16 38h34a12 12 0 0 0 0-24 16 16 0 0 0-30-3A13 13 0 0 0 16 38z" fill={color} />
        </svg>
      );
    case "db":
      return (
        <svg width="34" height="40" viewBox="0 0 34 40">
          <ellipse cx="17" cy="7" rx="15" ry="6" fill={color} />
          <path d="M2 7v26c0 3.3 6.7 6 15 6s15-2.7 15-6V7c0 3.3-6.7 6-15 6S2 10.3 2 7z" fill={color} opacity=".75" />
        </svg>
      );
    case "ring":
      return (
        <svg width="36" height="36" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="13" fill="none" stroke={color} strokeWidth="6" />
        </svg>
      );
    case "text":
      return (
        <span className="block font-mono text-[15px] font-semibold bg-white px-3 py-1.5 rounded-full shadow-lg shadow-ink/15" style={{ color }}>
          {text}
        </span>
      );
  }
}

export default function BackgroundFX() {
  const active = useActiveSection();
  const stickerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fillRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const blobsRef = useRef<HTMLDivElement>(null);

  // 🌈 1. Paint the whole page in this section's colour (CSS makes it melt)
  useEffect(() => {
    document.body.style.backgroundColor = palette[active].bg;
  }, [active]);

  // 🎢 2. On every scroll: move stickers (parallax), blobs and the progress packet
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const draw = () => {
      const y = window.scrollY;
      const h = window.innerHeight;
      const max = document.documentElement.scrollHeight - h;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

      if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress})`;
      if (dotRef.current) dotRef.current.style.top = `${progress * 100}%`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;

      if (reduce) return;

      if (blobsRef.current) blobsRef.current.style.transform = `translateY(${y * 0.12}px)`;

      const loop = h * 1.3; // stickers wrap around so they never run out
      stickerRefs.current.forEach((el, i) => {
        if (!el) return;
        const s = stickers[i];
        const start = (s.y / 100) * loop;
        const pos = (((start - y * s.speed) % loop) + loop) % loop - h * 0.15;
        const sway = Math.sin(y / 400 + i) * 24;
        el.style.transform = `translate3d(${sway}px, ${pos}px, 0) rotate(${y * s.speed * 0.15}deg)`;
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const colours = palette[active];

  return (
    <div aria-hidden="true">
      {/* 🫧 two soft blobs that change colour per section */}
      <div ref={blobsRef} className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute -right-[14vw] -top-[12vw] w-[52vw] h-[52vw] max-w-[760px] max-h-[760px] rounded-full opacity-55 blur-[2px] animate-morph transition-colors duration-[1200ms]"
          style={{ backgroundColor: colours.blob, backgroundImage: "radial-gradient(circle at 30% 30%, #ffffff, transparent 70%)" }}
        />
        <div
          className="absolute -left-[18vw] -bottom-[20vw] w-[44vw] h-[44vw] max-w-[640px] max-h-[640px] rounded-full opacity-50 blur-[2px] animate-morph-slow [animation-direction:reverse] transition-colors duration-[1200ms]"
          style={{ backgroundColor: colours.blob2, backgroundImage: "radial-gradient(circle at 30% 30%, #ffffff, transparent 70%)" }}
        />
      </div>

      {/* ⭐ floating stickers */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {stickers.map((s, i) => (
          <div
            key={i}
            ref={(el) => {
              stickerRefs.current[i] = el;
            }}
            className={`absolute top-0 will-change-transform ${i % 2 ? "hidden sm:block" : ""}`}
            style={{ left: `${s.x}%` }}
          >
            <div className="animate-bob" style={{ animationDuration: `${5 + (i % 5)}s`, animationDelay: `${-i * 0.7}s` }}>
              <Shape kind={s.kind} color={s.color} text={s.text} />
            </div>
          </div>
        ))}
      </div>

      {/* 📍 the data packet riding a wire (laptops) */}
      <div className="hidden md:block fixed right-6 top-[20vh] bottom-[20vh] w-[3px] rounded-full bg-ink/10 z-20 pointer-events-none">
        <div ref={fillRef} className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-grape to-bubblegum scale-y-0" />
        <div ref={dotRef} className="absolute left-1/2 top-0 size-[18px] -ml-[9px] -mt-[9px] rounded-full bg-bubblegum shadow-[0_0_0_5px_#ff6f9c33,0_0_20px_#ff6f9c]" />
      </div>

      {/* 📱 a thin progress bar on phones */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-1 z-40 pointer-events-none">
        <div ref={barRef} className="h-full origin-left bg-gradient-to-r from-grape to-bubblegum scale-x-0" />
      </div>
    </div>
  );
}
