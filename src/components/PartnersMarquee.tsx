import { Reveal } from "./Reveal";

const partners = [
  { name: "Zener", type: "image" as const, src: "/logos/zener.png" },
  { name: "Sodigaz", type: "wordmark" as const },
  { name: "TotalEnergies", type: "image" as const, src: "/logos/totalenergies.svg" },
];

function LogoCard({ partner }: { partner: (typeof partners)[number] }) {
  return (
    <div className="clip-cut flex h-24 w-56 shrink-0 items-center justify-center bg-white px-8 shadow-lg shadow-black/10 transition-transform duration-300 hover:-translate-y-1">
      {partner.type === "image" ? (
        <img
          src={partner.src}
          alt={partner.name}
          className="max-h-14 w-full object-contain"
          loading="lazy"
        />
      ) : (
        <span
          className="text-2xl text-[#1e3a8a]"
          style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontWeight: 600 }}
        >
          {partner.name}
        </span>
      )}
    </div>
  );
}

export function PartnersMarquee() {
  const loop = [...partners, ...partners, ...partners, ...partners];

  return (
    <Reveal delay={0.2} className="mt-16 border-t border-white/10 pt-10">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Ils nous font confiance</p>

      <div className="group mask-fade-x relative mt-6 overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-5 group-hover:[animation-play-state:paused]">
          {loop.map((partner, i) => (
            <LogoCard key={`${partner.name}-${i}`} partner={partner} />
          ))}
        </div>
      </div>
    </Reveal>
  );
}
