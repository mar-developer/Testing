import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { heroStats } from "@/lib/data";
import { Counter } from "@/components/Counter";
import { Button } from "@/components/ui/button";

const words = ["Create.", "Automate.", "Deliver."];

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] as const },
  });

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line px-[clamp(22px,4.5vw,80px)] pb-[clamp(48px,7vw,96px)] pt-[clamp(40px,7vw,104px)]"
    >
      {/* Ambient violet glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-8%] top-[-14%] z-0 h-[min(560px,80vw)] w-[min(560px,80vw)] rounded-full blur-[30px]"
        style={{
          background:
            "radial-gradient(circle, var(--violet-bg), transparent 66%)",
        }}
      />

      <div className="v3herogrid relative z-10">
        {/* Left column */}
        <div>
          <motion.div
            {...rise(0.05)}
            className="font-head mb-[clamp(20px,2.6vw,30px)] inline-flex items-center gap-[9px] rounded-full border border-eyebrow-brd px-3.5 py-[7px] text-[11.5px] font-bold uppercase tracking-[0.16em] text-heading"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            AI Creative Director
          </motion.div>

          <h1 className="font-head m-0 text-[clamp(48px,8.5vw,104px)] font-extrabold leading-[0.92] tracking-[-0.03em] text-text">
            {words.map((w, i) => (
              <motion.span
                key={w}
                {...rise(0.14 + i * 0.12)}
                className="block"
                style={i === 1 ? { color: "var(--heading)" } : undefined}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            {...rise(0.5)}
            className="mt-[clamp(20px,2.6vw,30px)] max-w-[440px] text-pretty text-[clamp(16px,2.1vw,19px)] leading-[1.6] text-muted"
          >
            I design, build and automate AI-native brand content — lookbooks,
            campaigns and the workflows that ship them, all in one studio.
            ikim ticnap
          </motion.p>

          <motion.div
            {...rise(0.62)}
            className="mt-[clamp(26px,3vw,36px)] flex flex-wrap items-center gap-4"
          >
            <Button asChild size="lg">
              <a href="#work">
                View work <ArrowRight className="h-[18px] w-[18px]" />
              </a>
            </Button>
            <a
              href="#services"
              className="font-head border-b border-line-strong px-2 py-[15px] text-[15px] font-semibold text-text no-underline"
            >
              What I do
            </a>
          </motion.div>

          {/* Count-up stats */}
          <motion.div
            {...rise(0.74)}
            className="mt-[clamp(30px,3.6vw,46px)] flex flex-wrap gap-[clamp(24px,4vw,52px)]"
          >
            {heroStats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-[clamp(24px,4vw,52px)]">
                {i > 0 && <span className="hidden h-10 w-px bg-line sm:block" />}
                <div>
                  <Counter
                    to={s.value}
                    suffix={s.suffix}
                    className="font-head block text-[clamp(26px,3.4vw,34px)] font-extrabold text-text"
                  />
                  <div className="mt-0.5 text-[12.5px] tracking-[0.02em] text-muted2">
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column — portrait card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
          className="w-full max-w-[clamp(380px,54vw,660px)] justify-self-end"
        >
          <div className="relative overflow-hidden rounded-3xl border border-line shadow-card">
            <img
              src="/images/hero.jpg"
              alt="MeiMei — AI creative director portrait"
              className="block aspect-square w-full object-cover"
              style={{ objectPosition: "50% 22%" }}
            />
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-[9px] rounded-full border border-white/20 bg-[rgba(10,15,36,0.68)] px-[15px] py-[9px] font-head text-[13px] font-semibold text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#57C77E] shadow-[0_0_0_3px_rgba(87,199,126,0.28)]" />
              Available for projects
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
