import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <Section id="experience" command="$ tail experience.log" title="Experience">
      <div className="space-y-6">
        {experience.map((job, i) => (
          <Reveal key={job.company + job.start} delay={150 + i * 100}>
            <article className="relative bg-white/80 rounded-3xl p-5 sm:p-6 md:p-9 shadow-xl shadow-ink/10 overflow-hidden">
              {/* coloured strip on the left */}
              <span className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-grape to-bubblegum" />

              {/* log line: start */}
              <p className="font-mono text-[13px] md:text-sm">
                <span className="text-dim">[{job.start} → {job.end}]</span>{" "}
                <span className="text-[#1d9a6c] font-semibold">STARTED</span>{" "}
                <span className="text-dim">· {job.place}</span>
              </p>

              <h3 className="font-display font-bold text-[clamp(24px,3vw,34px)] leading-tight mt-2 mb-4">
                {job.role} <span className="text-grape">@ {job.company}</span>
              </h3>

              <ul className="list-disc pl-5 space-y-2 text-[15px] sm:text-[17px] leading-relaxed marker:text-grape">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-5">
                {job.tags.map((tag) => (
                  <span key={tag} className="font-mono text-xs font-semibold bg-[#efe9ff] text-grape px-3 py-1.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              {/* log line: end */}
              <p className="font-mono text-[13px] md:text-sm mt-5">
                <span className="text-dim">[{job.end}]</span>{" "}
                <span className="text-[#c98a12] font-semibold">DONE ✓</span>{" "}
                <span className="text-dim">internship completed</span>
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
