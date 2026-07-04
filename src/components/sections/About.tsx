import { capabilities } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section
      id="about"
      className="relative border-b border-line px-[clamp(22px,4.5vw,80px)] py-[clamp(60px,8vw,110px)]"
    >
      <Reveal className="mb-[clamp(34px,4.2vw,56px)] flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="font-head mb-3.5 text-xs font-bold uppercase tracking-[0.16em] text-heading">
            03 — About
          </div>
          <h2 className="font-head m-0 text-[clamp(30px,5vw,50px)] font-extrabold leading-none tracking-[-0.02em] text-text">
            An AI-first studio,
            <br />
            zero fluff.
          </h2>
        </div>
        <p className="m-0 max-w-[360px] text-pretty text-[clamp(15px,2vw,17px)] leading-[1.6] text-muted">
          Six disciplines take a brand from a first prompt to a fully automated
          content operation — here's where I go deep.
        </p>
      </Reveal>

      <div className="border-t border-line">
        {capabilities.map((c) => (
          <Reveal key={c.no}>
            <a
              href="#contact"
              className="v3learnrow group border-b border-line px-[clamp(6px,1vw,14px)] py-[clamp(20px,2.4vw,30px)] no-underline transition-colors hover:bg-panel"
            >
              <span className="font-head min-w-[clamp(40px,4vw,58px)] text-[clamp(22px,3vw,32px)] font-extrabold tracking-[-0.02em] text-heading">
                {c.no}
              </span>
              <span className="min-w-0">
                <span className="font-head block text-[clamp(17px,2.2vw,22px)] font-semibold leading-[1.2] text-text">
                  {c.title}
                </span>
                <span className="mt-1.5 block max-w-[640px] text-[14.5px] leading-[1.5] text-muted2">
                  {c.desc}
                </span>
              </span>
              <span className="v3learnlessons self-center whitespace-nowrap text-xs font-semibold uppercase tracking-[0.06em] text-muted3">
                {c.meta}
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
