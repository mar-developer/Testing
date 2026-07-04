import { motion } from "framer-motion";
import { services, caseStudies } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Services() {
  return (
    <section
      id="services"
      className="relative border-b border-line px-[clamp(22px,4.5vw,80px)] py-[clamp(60px,8vw,110px)]"
    >
      <Reveal className="mb-[clamp(34px,4.2vw,52px)] flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="font-head mb-3.5 text-xs font-bold uppercase tracking-[0.16em] text-heading">
            02 — Services
          </div>
          <h2 className="font-head m-0 text-[clamp(30px,5vw,50px)] font-extrabold leading-none tracking-[-0.02em] text-text">
            What I build
            <br />
            for brands.
          </h2>
        </div>
        <p className="m-0 max-w-[360px] text-pretty text-[clamp(15px,2vw,17px)] leading-[1.6] text-muted">
          From a single campaign to a fully automated content studio — pick the
          piece you need, or the whole pipeline.
        </p>
      </Reveal>

      {/* Service cards */}
      <div className="mb-[clamp(40px,5vw,72px)] grid gap-[clamp(14px,1.6vw,20px)] [grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr))]">
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.title} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -5 }}
                className="h-full rounded-[20px] border border-line bg-panel p-[clamp(22px,2.4vw,28px)] transition-colors hover:border-eyebrow-brd"
              >
                <div className="mb-[18px] flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-eyebrow-brd bg-chip text-accent">
                  <Icon className="h-[18px] w-[18px]" />
                </div>
                <h3 className="font-head m-0 mb-2 text-lg font-semibold text-text">
                  {s.title}
                </h3>
                <p className="m-0 mb-4 text-sm leading-[1.55] text-muted2">
                  {s.desc}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {s.steps.map((step) => (
                    <span
                      key={step}
                      className="rounded-lg border border-chip-brd bg-chip px-2.5 py-[5px] text-[11.5px] font-semibold text-muted"
                    >
                      {step}
                    </span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </div>

      {/* Selected builds — case study figures */}
      <Reveal className="mb-6 flex flex-wrap items-center gap-3.5">
        <h3 className="font-head m-0 text-[clamp(19px,2.4vw,24px)] font-bold text-text">
          Peek inside a real build
        </h3>
        <div className="h-px min-w-[30px] flex-1 bg-line" />
        <span className="text-[12.5px] text-muted2">
          Client pipelines, start to finish
        </span>
      </Reveal>

      <div className="flex flex-col gap-[clamp(18px,2.4vw,28px)]">
        {caseStudies.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.05}>
            <motion.figure
              whileHover={{ scale: 1.01 }}
              className="m-0 overflow-hidden rounded-[20px] border border-line bg-img-card-bg shadow-card"
            >
              <figcaption className="flex items-center justify-between gap-3.5 border-b border-line px-[clamp(18px,2.2vw,24px)] py-[clamp(15px,1.9vw,20px)]">
                <div className="flex items-center gap-3">
                  <span className="h-[9px] w-[9px] flex-none rounded-full bg-accent" />
                  <div>
                    <div className="font-head text-[clamp(15px,1.9vw,17px)] font-semibold text-text">
                      {c.title}
                    </div>
                    <div className="mt-px text-[12.5px] text-muted2">{c.sub}</div>
                  </div>
                </div>
                <span className="font-head whitespace-nowrap rounded-full border border-eyebrow-brd px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-heading">
                  {c.tag}
                </span>
              </figcaption>
              <img
                src={c.image}
                alt={c.title}
                loading="lazy"
                className="block w-full"
              />
            </motion.figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
