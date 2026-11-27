"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

export default function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  // 1️⃣ A "pointer" to the real box on the page
  const ref = useRef<HTMLDivElement>(null);

  // 2️⃣ A memory: has this box been seen yet?
  const [visible, setVisible] = useState(false);

  // 3️⃣ After the box appears on the page, start watching it
  useEffect(() => {
    const box = ref.current;
    if (!box) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);       // it's on screen → show it!
          observer.disconnect();  // stop watching (only animate once)
        }
      },
      { threshold: 0.15 }         // trigger when 15% of it is visible
    );

    observer.observe(box);
    return () => observer.disconnect(); // clean up if the box disappears
  }, []);

  // 4️⃣ Hidden & lower until visible, then fade up into place
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-700 ease-[cubic-bezier(.2,.9,.25,1.2)] ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
    >
      {children}
    </div>
  );
}
