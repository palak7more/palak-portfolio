"use client";

import { useEffect, useState } from "react";

// Each line: is it a command ($) or an answer (>)?
const lines = [
  { command: true, text: "whoami", color: "text-[#efeaff]" },
  { command: false, text: "aspiring backend developer", color: "text-[#c9c2ef]" },
  { command: false, text: "B.Voc student @ TCET", color: "text-[#c9c2ef]" },
  { command: true, text: "echo $MOOD", color: "text-[#efeaff]" },
  { command: false, text: "curious, caffeinated, ready to build ✦", color: "text-[#ffd66b]" },
];

// Where each line starts and ends, counted in characters from the very beginning
const starts: number[] = [];
let running = 0;
for (const line of lines) {
  starts.push(running);
  running += line.text.length;
}
const TOTAL = running;
const ends = lines.map((l, i) => starts[i] + l.text.length);

export default function Terminal() {
  const [count, setCount] = useState(0); // how many characters are typed so far

  useEffect(() => {
    // People who prefer less motion see everything at once ♿
    if (count >= TOTAL) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const instant = setTimeout(() => setCount(TOTAL), 0);
      return () => clearTimeout(instant);
    }

    const lineIndex = starts.findIndex((s, i) => count >= s && count < ends[i]);
    const isCommand = lines[lineIndex]?.command;
    const atLineStart = starts.includes(count) && count > 0;

    // commands type slowly like a human; answers appear fast like a computer
    const delay = atLineStart ? 450 : isCommand ? 85 : 22;
    const timer = setTimeout(() => setCount((c) => c + 1), delay);
    return () => clearTimeout(timer);
  }, [count]);

  return (
    <div className="rounded-3xl bg-term text-[#efeaff] overflow-hidden shadow-2xl shadow-ink/40">
      <div className="flex items-center gap-2 px-4 py-3.5 bg-[#2d2755] font-mono text-xs text-[#a69fd0]">
        <span className="size-3 rounded-full bg-[#ff8fb1]" />
        <span className="size-3 rounded-full bg-[#ffd66b]" />
        <span className="size-3 rounded-full bg-[#8fe3c4]" />
        <span className="ml-auto">palak@portfolio ~</span>
      </div>

      {/* screen readers get the full text right away */}
      <p className="sr-only">
        whoami: aspiring backend developer, B.Voc Software Development student at TCET. Mood: curious,
        caffeinated, ready to build.
      </p>

      <div aria-hidden="true" className="p-5 sm:p-6 md:p-8 font-mono text-[12.5px] sm:text-[13px] md:text-[15px] leading-6 sm:leading-7 min-h-[180px] sm:min-h-[210px]">
        {lines.map((line, i) => {
          if (count < starts[i] && i > 0) return null; // not reached yet
          const shown = line.text.slice(0, Math.max(0, count - starts[i]));
          const typingHere = count >= starts[i] && (count < ends[i] || i === lines.length - 1);

          return (
            <p key={i} className="whitespace-pre-wrap break-words">
              <span className={line.command ? "text-[#8fd8ff]" : "text-[#8b84b8]"}>
                {line.command ? "$ " : "> "}
              </span>
              <span className={line.color}>{shown}</span>
              {typingHere && (
                <span className="inline-block w-2 h-[1.05em] ml-0.5 align-[-3px] bg-[#ff8fb1] animate-blink" />
              )}
            </p>
          );
        })}
      </div>
    </div>
  );
}
