"use client";

import { useState } from "react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { skillGroups, projectRefs } from "@/data/portfolio";

export default function Skills() {
  // 🧠 Which skill is selected? (group number + skill number)
  const [active, setActive] = useState({ group: 0, skill: 0 });

  const group = skillGroups[active.group];
  const skill = group.skills[active.skill];
  const used = skill.uses.map((id) => projectRefs[id]);

  return (
    <Section id="skills" command="$ ls skills/" title="Skills — tap or hover to see where I used them">
      <div className="grid gap-8 items-start md:grid-cols-[1.1fr_0.9fr]">
        {/* LEFT: skill groups */}
        <div className="space-y-4 order-2 md:order-none">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.name} delay={gi * 100}>
              <div
                className="bg-white/80 rounded-3xl p-4 sm:p-5 shadow-xl shadow-ink/10"
                style={{ "--c": g.color } as React.CSSProperties}
              >
                <h3 className="font-display font-semibold text-xl mb-3 flex items-center gap-2.5">
                  <span className="size-3 rounded-full bg-[var(--c)]" />
                  {g.name}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s, si) => {
                    const isOn = active.group === gi && active.skill === si;
                    const pick = () => setActive({ group: gi, skill: si });

                    return (
                      <button
                        key={s.name}
                        type="button"
                        onMouseEnter={pick}
                        onFocus={pick}
                        onClick={pick}
                        aria-pressed={isOn}
                        className={`min-h-11 px-3.5 sm:px-4 rounded-2xl border-2 font-semibold text-sm sm:text-[15px] transition duration-300 ease-[cubic-bezier(.2,.9,.25,1.4)] hover:-translate-y-1 hover:-rotate-2 hover:border-[var(--c)] focus-visible:outline-none focus-visible:border-[var(--c)] ${
                          isOn
                            ? "bg-[var(--c)] text-white border-[var(--c)] -translate-y-1 -rotate-2 shadow-lg"
                            : "bg-white text-ink border-transparent"
                        }`}
                      >
                        {s.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* RIGHT: the panel */}
        <Reveal delay={200} className="order-1 md:order-none sticky top-[64px] md:top-24 z-10">
          <aside
            aria-live="polite"
            className="bg-term text-[#efeaff] rounded-3xl p-5 md:p-6 min-h-[230px] md:min-h-[340px] transition-shadow duration-500"
            style={{ boxShadow: `0 30px 60px -28px ${group.color}` }}
          >
            <p className="font-mono text-[13px] text-[#8fd8ff] mb-3">
              $ grep -r &quot;{skill.name}&quot; projects/
            </p>
            <h3
              className="font-display font-bold text-2xl md:text-3xl mb-1"
              style={{ color: group.color === "#7b5cff" ? "#b9a2ff" : group.color }}
            >
              {skill.name}
            </h3>
            <p className="text-[#c9c2ef] text-[15px] mb-4">
              {skill.note ?? (used.length === 1 ? "Used in 1 project:" : `Used in ${used.length} projects:`)}
            </p>

            <div key={skill.name} className="space-y-2.5">
              {used.map((p, i) => (
                <a
                  key={p.title}
                  href={p.link}
                  className="block rounded-2xl bg-white/10 px-4 py-3.5 transition hover:bg-white/20 hover:translate-x-1 animate-pop"
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <b className="block font-display font-semibold text-lg">{p.title}</b>
                  <span className="text-sm text-[#c9c2ef]">{p.blurb}</span>
                </a>
              ))}
            </div>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
