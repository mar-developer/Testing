import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { packages } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function Packages() {
  return (
    <section
      id="packages"
      className="relative border-b border-line bg-bg-soft px-[clamp(22px,4.5vw,80px)] py-[clamp(60px,8vw,110px)] transition-colors duration-500"
    >
      <Reveal className="mb-[clamp(34px,4.2vw,52px)] max-w-[520px]">
        <div className="font-head mb-3.5 text-xs font-bold uppercase tracking-[0.16em] text-heading">
          Packages
        </div>
        <h2 className="font-head m-0 text-[clamp(30px,5vw,50px)] font-extrabold tracking-[-0.02em] text-text">
          Ways to work together.
        </h2>
      </Reveal>

      <div className="grid items-stretch gap-[clamp(16px,2vw,22px)] [grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))]">
        {packages.map((p, i) => {
          const isPopular = p.popular;
          const isViolet = p.accent === "violet";
          return (
            <Reveal key={p.name} delay={i * 0.05} className="flex">
              <motion.div
                whileHover={{ y: -4 }}
                className={cn(
                  "relative flex w-full flex-col rounded-[22px] p-[clamp(26px,3vw,34px)]",
                  isPopular
                    ? "border border-accent bg-accent shadow-[0_40px_80px_-34px_rgba(0,0,0,0.5)]"
                    : isViolet
                    ? "border border-violet-brd bg-gradient-to-b from-violet-bg to-transparent"
                    : "border border-line bg-panel"
                )}
              >
                {isPopular && (
                  <div className="absolute right-[22px] top-[22px] rounded-full bg-black/30 px-3 py-[5px] text-[11px] font-bold uppercase tracking-[0.1em] text-white">
                    Popular
                  </div>
                )}
                <div
                  className={cn(
                    "font-head text-[15px] font-semibold",
                    isPopular ? "text-white" : "text-muted"
                  )}
                >
                  {p.name}
                </div>
                <div
                  className={cn(
                    "font-head mb-1 mt-3 text-[clamp(36px,5vw,48px)] font-extrabold",
                    isPopular ? "text-white" : "text-text"
                  )}
                >
                  {p.price}
                </div>
                <div
                  className={cn(
                    "mb-[22px] text-[13px]",
                    isPopular ? "text-white/80" : "text-muted2"
                  )}
                >
                  {p.cadence}
                </div>
                <div className="mb-[26px] flex flex-col gap-[11px]">
                  {p.features.map((f) => (
                    <div
                      key={f}
                      className={cn(
                        "flex gap-2.5 text-[14.5px] leading-[1.4]",
                        isPopular ? "text-white/[0.94]" : "text-muted"
                      )}
                    >
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 flex-none",
                          isPopular
                            ? "text-white"
                            : isViolet
                            ? "text-violet"
                            : "text-heading"
                        )}
                      />
                      {f}
                    </div>
                  ))}
                </div>
                <a
                  href="#contact"
                  className={cn(
                    "font-head mt-auto rounded-xl px-4 py-3.5 text-center text-[15px] font-bold no-underline transition-transform hover:-translate-y-0.5",
                    isPopular
                      ? "bg-[#0B1640] text-white"
                      : isViolet
                      ? "border border-violet-brd text-text"
                      : "border border-line-strong text-text"
                  )}
                >
                  {p.cta}
                </a>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
