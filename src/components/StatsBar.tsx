import { Counter } from "./Counter";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";
import { stats } from "../data/site";

const icons: IconName[] = ["Warehouse", "Gauge", "Truck", "Zap"];

export function StatsBar() {
  return (
    <div className="border-b border-white/10 bg-navy-950">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08}>
            <div
              className={`flex items-center gap-4 px-6 py-8 sm:px-8 ${
                i > 0 ? "border-t border-white/10 lg:border-t-0 lg:border-l" : ""
              } ${i === 2 ? "border-t lg:border-t-0" : ""}`}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-navy-900">
                <Icon name={icons[i]} size={19} className="text-flame-500" />
              </span>
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-0.5 text-xs leading-snug text-slate-400">{stat.label}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
