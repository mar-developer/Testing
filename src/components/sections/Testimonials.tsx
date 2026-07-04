import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Testimonials() {
  return (
    <section className="relative overflow-hidden border-b border-line px-[clamp(22px,4.5vw,80px)] py-[clamp(60px,8vw,110px)]">
      <Reveal className="mb-[clamp(34px,4.2vw,52px)]">
        <div className="font-head mb-3.5 text-xs font-bold uppercase tracking-[0.16em] text-heading">
          Loved by clients
        </div>
        <h2 className="font-head m-0 text-[clamp(28px,4.8vw,46px)] font-extrabold tracking-[-0.02em] text-text">
          Results, not theory.
        </h2>
      </Reveal>

      <div className="grid gap-[clamp(16px,2vw,22px)] [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]">
        {testimonials.map((q, i) => (
          <Reveal key={q.name} delay={i * 0.05} className="flex">
            <div className="flex w-full flex-col rounded-[22px] border border-line bg-panel p-[clamp(26px,2.8vw,34px)]">
              <div className="mb-4 flex gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-[17px] w-[17px] fill-current" />
                ))}
              </div>
              <p className="font-serif-display m-0 mb-6 text-pretty text-[clamp(18px,2.2vw,21px)] leading-[1.5] text-text">
                “{q.text}”
              </p>
              <div className="mt-auto flex items-center gap-3">
                <div
                  className="font-head flex h-11 w-11 items-center justify-center rounded-full text-[#0B1640] font-bold"
                  style={{ background: q.avatar }}
                >
                  {q.initials}
                </div>
                <div>
                  <div className="font-head text-[14.5px] font-semibold text-text">
                    {q.name}
                  </div>
                  <div className="text-[12.5px] text-muted2">{q.role}</div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
