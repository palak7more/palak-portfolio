import Reveal from "@/components/Reveal";

type SectionProps = {
  id: string;
  command: string;
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, command, title, children }: SectionProps) {
  return (
    <section
      id={id}
      className="relative max-w-[1320px] mx-auto px-[max(6vw,18px)] py-[clamp(64px,10vw,150px)]"
    >
      <Reveal>
        <p className="inline-block font-mono text-[13px] font-semibold text-grape bg-white/70 px-3 py-1.5 rounded-full mb-4">
          {command}
        </p>
      </Reveal>

      <Reveal delay={100}>
        <h2 className="font-display font-bold text-[clamp(34px,5.6vw,68px)] leading-[1.05] mb-6 sm:mb-8 text-balance">
          {title}
        </h2>
      </Reveal>

      {children}
    </section>
  );
}
