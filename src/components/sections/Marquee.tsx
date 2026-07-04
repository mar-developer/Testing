import { motion, useReducedMotion } from "framer-motion";
import { marqueeWords } from "@/lib/data";

export function Marquee() {
  const reduce = useReducedMotion();
  // Duplicated once so the -50% translate loops seamlessly.
  const row = [...marqueeWords, ...marqueeWords];

  return (
    <div className="overflow-hidden border-b border-line bg-accent">
      <motion.div
        className="flex w-max"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 24, ease: "linear", repeat: Infinity }}
      >
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="font-head flex items-center gap-[clamp(24px,3vw,44px)] whitespace-nowrap px-[clamp(12px,1.5vw,22px)] py-3.5 text-[clamp(14px,1.7vw,17px)] font-bold tracking-[0.02em] text-accent-ink"
            aria-hidden={dup === 1}
          >
            {row.map((w, i) => (
              <span key={`${dup}-${i}`} className="flex items-center gap-[clamp(24px,3vw,44px)]">
                <span>{w}</span>
                <span className="opacity-50">✦</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
