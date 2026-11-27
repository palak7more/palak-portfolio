import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { contact } from "@/data/portfolio";

export default function Contact() {
  // Build the "JSON response" lines; the email line only appears once you add your email
  const rows: { key: string; value: string; href?: string }[] = [
    { key: "status", value: "200 OK · open to internships" },
    { key: "location", value: contact.location },
    ...(contact.email ? [{ key: "email", value: contact.email, href: `mailto:${contact.email}` }] : []),
    { key: "linkedin", value: "linkedin.com/in/palak-more-419072353", href: contact.linkedin },
    { key: "github", value: "github.com/palak7more", href: contact.github },
  ];

  return (
    <Section id="contact" command="$ curl /contact → response" title="Let's talk!">
      <div className="grid gap-10 items-start md:grid-cols-[1.1fr_0.9fr]">
        <Reveal delay={150}>
          <pre className="font-mono text-[11.5px] sm:text-[13px] md:text-[15px] leading-7 sm:leading-8 bg-term text-[#efeaff] rounded-3xl p-6 md:p-7 overflow-x-auto shadow-2xl shadow-ink/30">
            <span>{"{"}</span>
            {"\n"}
            {rows.map((row, i) => (
              <span key={row.key}>
                {"  "}
                <span className="text-[#ff8fb1]">&quot;{row.key}&quot;</span>
                {": "}
                {row.href ? (
                  <a href={row.href} className="text-[#ffd66b] underline decoration-dotted underline-offset-4 hover:text-white">
                    &quot;{row.value}&quot;
                  </a>
                ) : (
                  <span className="text-[#ffd66b]">&quot;{row.value}&quot;</span>
                )}
                {i < rows.length - 1 ? "," : ""}
                {"\n"}
              </span>
            ))}
            <span>{"}"}</span>
          </pre>
        </Reveal>

        <Reveal delay={250}>
          <div className="space-y-5">
            <p className="text-base sm:text-lg md:text-xl leading-relaxed">
              I&apos;m looking for <strong>software engineering and backend internships</strong>. If you
              have a role, a project or just want to say hi, my inbox is open 💌
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href={contact.linkedin} variant="solid">Connect on LinkedIn</Button>
              <Button href={contact.github}>GitHub ↗</Button>
              {contact.email && <Button href={`mailto:${contact.email}`}>Email me</Button>}
            </div>
            {contact.email && <p className="text-dim">or write to <strong>{contact.email}</strong></p>}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
