import Section from "@/components/Section";
import Reveal from "@/components/Reveal";

const headers = [
  { key: "College", value: "TCET, Mumbai" },
  { key: "Degree", value: "B.Voc in Software Development" },
  { key: "CGPA", value: "10 / 10 ✦" },
  { key: "Batch", value: "2023 – 2027" },
  { key: "Loves", value: "backend, databases, clean UI" },
  { key: "Looking-for", value: "SDE / backend internships" },
];

export default function About() {
  return (
    <Section id="about" command="$ cat about.md" title="A little about me">
      <div className="grid gap-10 items-start md:grid-cols-[0.9fr_1.1fr]">
        {/* LEFT: request headers card */}
        <Reveal delay={150}>
          <div className="font-mono text-[12.5px] sm:text-sm leading-7 sm:leading-8 bg-white/80 rounded-3xl p-5 sm:p-6 shadow-xl shadow-ink/10 overflow-x-auto">
            <p className="whitespace-nowrap">
              <span className="text-bubblegum font-semibold">GET</span> /palak-more HTTP/1.1
            </p>
            {headers.map((h) => (
              <p key={h.key} className="whitespace-nowrap">
                <span className="text-grape">{h.key}:</span> {h.value}
              </p>
            ))}
          </div>
        </Reveal>

        {/* RIGHT: about text */}
        <Reveal delay={250}>
          <div className="space-y-4 sm:space-y-5 text-base sm:text-lg md:text-[19px] leading-relaxed">
            <p>
              I&apos;m a B.Voc Software Development student at{" "}
              <strong>Thakur College of Engineering &amp; Technology</strong> who enjoys building
              practical software that solves real, everyday problems.
            </p>
            <p>
              I&apos;ve built a <strong>Student Management System</strong> in Java and MySQL,
              designed <strong>Intern Hub</strong> to bring a college&apos;s scattered internship
              updates into one place, and shipped business websites and Shopify storefronts as an
              intern at <strong>Encompass Ideas</strong>.
            </p>
            <p>Right now I&apos;m looking for software engineering and backend internships.</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
