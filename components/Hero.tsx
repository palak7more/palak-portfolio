import Image from "next/image";
import Button from "@/components/Button";
import Terminal from "@/components/Terminal";

const tags = [
  { text: "hello world!", position: "top-[6%] -left-[6%]", color: "text-bubblegum", speed: "[animation-duration:5s]" },
  { text: "Java ☕", position: "bottom-[14%] -left-[4%]", color: "text-cloud", speed: "[animation-duration:6s]" },
  { text: "SQL", position: "top-[46%] -right-[8%]", color: "text-grape", speed: "[animation-duration:4.4s]" },
  { text: "open to internships", position: "-bottom-[2%] right-[8%]", color: "text-[#c98a12]", speed: "[animation-duration:5.6s]" },
];

export default function Hero() {
  return (
    <header
      id="top"
      className="min-h-screen max-w-[1320px] mx-auto px-[max(6vw,18px)] pt-24 sm:pt-32 pb-12 sm:pb-16 grid gap-10 sm:gap-12 items-center md:grid-cols-[1.25fr_0.9fr]"
    >
      {/* LEFT: terminal + text */}
      <div>
        <Terminal />

        <h1 className="font-display font-bold text-[clamp(46px,8vw,104px)] leading-none mt-7 sm:mt-8 mb-3">
          Hi, I&apos;m{" "}
          <span className="inline-block text-grape animate-wave origin-[70%_80%]">Palak</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-dim max-w-xl">
          An aspiring backend developer who likes turning messy, everyday problems into tidy software.
        </p>

        <div className="flex flex-wrap gap-3 mt-6">
          <Button href="#projects" variant="solid">See my projects</Button>
          <Button href="https://github.com/palak7more">GitHub ↗</Button>
          <Button href="https://www.linkedin.com/in/palak-more-419072353">LinkedIn ↗</Button>
        </div>
      </div>

      {/* RIGHT: photo blob + floating tags */}
      <div className="relative justify-self-center w-[min(460px,70vw)] aspect-square order-first md:order-none">
        <div className="absolute inset-0 overflow-hidden border-[6px] sm:border-8 border-white bg-white shadow-2xl shadow-grape/50 animate-morph">
          <Image
            src="/palak.jpg"
            alt="Portrait of Palak More"
            fill
            priority
            sizes="(max-width: 768px) 70vw, 460px"
            className="object-cover"
          />
        </div>

        {tags.map((tag) => (
          <span
            key={tag.text}
            className={`absolute ${tag.position} ${tag.color} ${tag.speed} bg-white px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full font-bold text-xs sm:text-sm whitespace-nowrap shadow-lg shadow-ink/20 animate-bob`}
          >
            {tag.text}
          </span>
        ))}
      </div>
    </header>
  );
}
