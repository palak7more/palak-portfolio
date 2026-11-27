"use client";

import { useActiveSection, type SectionId } from "@/lib/useActiveSection";

// 1️⃣ Describe what ONE link looks like (TypeScript)
type NavLink = {
  label: string;
  short?: string; // shorter label for small phones
  id: SectionId;
};

// 2️⃣ The list of all links
const links: NavLink[] = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", short: "Work", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

// 3️⃣ The component
export default function Navbar() {
  const active = useActiveSection(); // which section are we in?

  return (
    <nav
      aria-label="Sections"
      className="fixed top-3 left-2 right-2 sm:top-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-30 flex items-center justify-between sm:justify-start gap-0.5 sm:gap-1 p-1 sm:p-1.5 rounded-full bg-white/80 backdrop-blur-md shadow-lg shadow-ink/20 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <a href="#top" className="hidden sm:block font-display font-bold text-lg px-3 whitespace-nowrap">
        Palak ✦
      </a>

      {links.map((link) => {
        const isActive = active === link.id;
        return (
          <a
            key={link.id}
            href={`#${link.id}`}
            aria-current={isActive ? "true" : undefined}
            className={`flex-1 sm:flex-none text-center px-2 sm:px-4 py-2.5 rounded-full text-[12.5px] sm:text-sm font-bold whitespace-nowrap transition duration-300 ${
              isActive ? "bg-ink text-white" : "text-dim hover:text-ink hover:bg-[#efe9ff]"
            }`}
          >
            <span className="sm:hidden">{link.short ?? link.label}</span>
            <span className="hidden sm:inline">{link.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
