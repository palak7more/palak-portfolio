"use client";

import Image from "next/image";
import type { Project } from "@/data/portfolio";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  // 🃏 tilt the card towards the mouse
  const tilt = (e: React.MouseEvent<HTMLElement>) => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5; // -0.5 (left) … 0.5 (right)
    const y = (e.clientY - r.top) / r.height - 0.5; // -0.5 (top) … 0.5 (bottom)
    card.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.04)`;
  };
  const reset = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <article
      onMouseMove={tilt}
      onMouseLeave={reset}
      className="snap-start shrink-0 w-[min(390px,82vw)] min-h-[340px] sm:min-h-[380px] rounded-[26px] sm:rounded-[30px] p-6 sm:p-7 flex flex-col gap-3 shadow-2xl shadow-ink/25 transition-[transform,box-shadow] duration-200 ease-out hover:shadow-ink/40 will-change-transform"
      style={{ backgroundColor: project.color }}
    >
      {/* top row: number + sparkle */}
      <div className="flex justify-between font-mono text-[13px] font-semibold opacity-65">
        <span>project {String(index + 1).padStart(2, "0")}</span>
        <span>✦</span>
      </div>

      {/* optional screenshot */}
      {project.image && (
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-white/50">
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes="390px"
            className="object-cover"
          />
        </div>
      )}

      <h3 className="font-display font-bold text-[clamp(28px,3vw,38px)] leading-[1.05]">
        {project.title}
      </h3>
      <p className="text-[15px] sm:text-base leading-relaxed">{project.description}</p>

      {/* tags stick to the bottom thanks to mt-auto */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.tags.map((tag) => (
          <span key={tag} className="text-xs font-bold bg-white/60 px-3 py-1.5 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      <a
        href={project.link}
        className="self-start inline-flex items-center min-h-11 px-5 rounded-full bg-ink text-white font-bold text-[15px] transition hover:-translate-y-0.5"
      >
        {project.linkText}
      </a>
    </article>
  );
}
