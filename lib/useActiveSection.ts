import { useEffect, useState } from "react";

// 🧭 The order of sections on the page (must match each section's id)
export const SECTION_IDS = ["top", "about", "skills", "experience", "projects", "contact"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

/**
 * A custom hook: tells you which section the visitor is looking at right now.
 * A section counts as "active" once its top has passed the middle of the screen.
 */
export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("top");

  useEffect(() => {
    const update = () => {
      let current: SectionId = "top";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) current = id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return active;
}
