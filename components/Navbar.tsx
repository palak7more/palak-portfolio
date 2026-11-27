"use client";

import { useActiveSection, type SectionId } from "@/lib/useActiveSection";

// 1️⃣ Describe what ONE link looks like (TypeScript)
type NavLink = {
  label: string;
  id: SectionId;
};

// 2️⃣ The list of all links
const links: NavLink[] = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

// 3️⃣ The component
export default function Navbar() {
  const active = useActiveSection(); // which section are we in?

  return (
    <nav
      aria-label="Sections"
      className="fixed top-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 p-1.5 rounded-full bg-white/80 backdrop-blur-md shadow-lg shadow-ink/20 max-w-[calc(100vw-20px)] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
            className={`px-4 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition duration-300 ${
              isActive ? "bg-ink text-white" : "text-dim hover:text-ink hover:bg-[#efe9ff]"
            }`}
          >
            {link.label}
          </a>
        );
      })}
    </nav>
  );
}
