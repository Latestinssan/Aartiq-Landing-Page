"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

type WordRevealProps = {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  shineLast?: boolean;
  amount?: number;
};

/**
 * Splits a line into words and reveals them one by one with a blur + 3D tilt,
 * the same cadence the Aavija reference site uses (85-100ms per word).
 */
export function WordReveal({
  text,
  className = "",
  wordClassName = "",
  delay = 0.15,
  stagger = 0.09,
  once = true,
  shineLast = false,
  amount = 0.35,
}: WordRevealProps) {
  const reduce = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <span className={className}>
      {words.map((word, i) => {
        const shine = shineLast && i === words.length - 1;
        return (
          <motion.span
            key={`${word}-${i}`}
            className={`inline-block will-change-transform ${
              shine
                ? "shine-text bg-[linear-gradient(90deg,#38bdf8,#818cf8,#c084fc,#38bdf8)] bg-clip-text text-transparent"
                : ""
            } ${wordClassName}`}
            style={{ transformPerspective: 700 }}
            initial={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, y: "0.55em", rotateX: -55, filter: "blur(14px)" }
            }
            whileInView={
              reduce ? { opacity: 1 } : { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }
            }
            viewport={{ once, amount }}
            transition={{ delay: delay + i * stagger, duration: 0.9, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        );
      })}
    </span>
  );
}

/** Thin gradient scroll-progress bar, fixed to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-sky-400 via-violet-500 to-pink-500 shadow-[0_0_14px_rgba(56,189,248,0.7)]"
    />
  );
}
