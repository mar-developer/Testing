import { useEffect, useRef } from "react";
import {
  useInView,
  useMotionValue,
  useReducedMotion,
  animate,
} from "framer-motion";

type CounterProps = {
  to: number;
  suffix?: string;
  className?: string;
};

/**
 * Count-up stat — replaces the bundle's hand-rolled rAF tween. Starts when the
 * number scrolls into view; cubic ease-out over 1.2s to match the original feel.
 */
export function Counter({ to, suffix = "", className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      if (ref.current) ref.current.textContent = `${to}${suffix}`;
      return;
    }
    const controls = animate(count, to, {
      duration: 1.2,
      ease: [0, 0, 0.2, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return controls.stop;
  }, [inView, to, suffix, count, reduce]);

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  );
}
