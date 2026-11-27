type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "plain";
};

export default function Button({ href, children, variant = "plain" }: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 min-h-12 px-6 rounded-full font-bold text-[15px] shadow-lg shadow-ink/20 transition duration-300 hover:-translate-y-1 hover:-rotate-2 focus-visible:outline-2 focus-visible:outline-grape";

  const look = variant === "solid" ? "bg-grape text-white" : "bg-white text-ink";

  return (
    <a href={href} className={`${base} ${look}`}>
      {children}
    </a>
  );
}
