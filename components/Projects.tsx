"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/portfolio";

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null); // the tall section
  const trackRef = useRef<HTMLDivElement>(null); // the row of cards

  // pinned = laptop mode: the section sticks and cards slide sideways as you scroll down
  const [pinned, setPinned] = useState(false);
  const [distance, setDistance] = useState(0); // how far (px) the row has to slide

  // 📏 1. Decide the mode and measure the row (again on every resize)
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const bigScreen = window.innerWidth >= 768;
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setPinned(bigScreen && !calm);
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // 🎢 2. In pinned mode, turn vertical scrolling into sideways movement
  useEffect(() => {
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!track || !section) return;
    if (!pinned) {
      track.style.transform = "";
      return;
    }

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrolledInto = -section.getBoundingClientRect().top; // px scrolled past the section's top
        const progress = distance > 0 ? Math.min(1, Math.max(0, scrolledInto / distance)) : 0;
        track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pinned, distance]);

  // ⬅️➡️ 3. Arrow buttons move by one card
  const go = (direction: 1 | -1) => {
    const card = trackRef.current?.querySelector("article");
    const step = (card?.getBoundingClientRect().width ?? 390) + 28;
    if (pinned) window.scrollBy({ top: direction * step, behavior: "smooth" });
    else trackRef.current?.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const arrowClass =
    "size-12 rounded-full bg-white text-ink text-lg font-bold shadow-lg shadow-ink/20 transition hover:-translate-y-1 hover:bg-grape hover:text-white";

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className={pinned ? "sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-16" : "py-[clamp(80px,10vw,150px)]"}>
        {/* heading row + arrow buttons */}
        <div className="w-full max-w-[1320px] mx-auto px-[max(6vw,18px)] flex flex-wrap items-end justify-between gap-4">
          <div>
            <Reveal>
              <p className="inline-block font-mono text-[13px] font-semibold text-grape bg-white/70 px-3 py-1.5 rounded-full mb-4">
                $ SELECT * FROM projects;
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="font-display font-bold text-[clamp(36px,5.6vw,68px)] leading-[1.05] mb-6">
                Things I&apos;ve built
              </h2>
            </Reveal>
          </div>
          <div className="flex gap-2.5 mb-6">
            <button type="button" aria-label="Previous project" onClick={() => go(-1)} className={arrowClass}>
              ←
            </button>
            <button type="button" aria-label="Next project" onClick={() => go(1)} className={arrowClass}>
              →
            </button>
          </div>
        </div>

        {/* the row of cards */}
        <Reveal delay={150}>
          <div
            ref={trackRef}
            tabIndex={0}
            aria-label="Projects"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
            }}
            className={`flex gap-5 sm:gap-7 px-[max(6vw,18px)] pt-4 pb-10 focus-visible:outline-none ${
              pinned
                ? "w-max will-change-transform"
                : "overflow-x-auto snap-x snap-mandatory scroll-px-[max(6vw,18px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            }`}
          >
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}

            {/* the friendly "more coming" card at the end */}
            <article className="snap-start shrink-0 w-[min(390px,82vw)] min-h-[340px] sm:min-h-[380px] rounded-[26px] sm:rounded-[30px] p-6 sm:p-7 flex flex-col justify-center gap-3 bg-white/70 border-[3px] border-dashed border-ink/20">
              <p className="font-mono text-[13px] font-semibold opacity-65">{projects.length} rows returned</p>
              <h3 className="font-display font-bold text-4xl">More cooking…</h3>
              <p>New projects are always in progress. Follow along on GitHub.</p>
              <a
                href="https://github.com/palak7more"
                className="self-start inline-flex items-center min-h-11 px-5 rounded-full bg-ink text-white font-bold text-[15px]"
              >
                github.com/palak7more ↗
              </a>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
