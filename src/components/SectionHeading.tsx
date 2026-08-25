import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className={`flex items-center gap-2.5 ${align === "center" ? "justify-center" : ""}`}>
        <span className="h-2 w-2 shrink-0 bg-flame-500" />
        <span className={`text-xs font-bold uppercase tracking-[0.2em] ${light ? "text-flame-400" : "text-flame-600"}`}>
          {eyebrow}
        </span>
      </span>
      <h2
        className={`mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-navy-950"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? "text-slate-300" : "text-slate-600"}`}>{subtitle}</p>
      )}
    </Reveal>
  );
}
