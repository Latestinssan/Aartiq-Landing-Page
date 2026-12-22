"use client";

import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const EASE = [0.22, 0.8, 0.25, 1] as const;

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
  stagger = 0.085,
  once = true,
  shineLast = false,
  amount = 0.3,
}: WordRevealProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  // One observer for the whole line: once it enters, every word animates in
  // order (left to right), exactly like the Aavija `[data-fxw]` reveal.
  const inView = useInView(ref, { once, amount });
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <span ref={ref} data-word-reveal className={className}>
      {words.map((word, i) => {
        const shine = shineLast && i === words.length - 1;
        return (
          <motion.span
            key={`${word}-${i}`}
            className={`inline-block will-change-transform ${
              shine
                ? "shine-text bg-[linear-gradient(90deg,#b7ade6,#6a66f4,#5f7ae8,#b7ade6)] bg-clip-text text-transparent"
                : ""
            } ${wordClassName}`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: "0.55em", filter: "blur(16px)" }}
            animate={
              inView
                ? reduce
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, filter: "blur(0px)" }
                : undefined
            }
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

/** Typewriter effect: types each phrase, holds, deletes, then moves on. */
export function Typewriter({
  phrases,
  className = "",
  typeSpeed = 55,
  deleteSpeed = 26,
  hold = 1800,
  loop = true,
  caretClassName = "bg-sky-300",
}: {
  phrases: string[];
  className?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  hold?: number;
  loop?: boolean;
  caretClassName?: string;
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index % phrases.length] ?? "";

  useEffect(() => {
    if (reduce) {
      setText(phrase);
      return;
    }
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (!deleting && text === phrase) {
      if (!loop && index === phrases.length - 1) return;
      timer = setTimeout(() => setDeleting(true), hold);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
    } else {
      timer = setTimeout(
        () => setText(phrase.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? deleteSpeed : typeSpeed,
      );
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [text, deleting, phrase, index, phrases.length, typeSpeed, deleteSpeed, hold, loop, reduce]);

  return (
    <span className={className}>
      {text}
      <span
        aria-hidden
        className={`ml-1 inline-block h-[1em] w-[2px] translate-y-[0.12em] ${caretClassName} ${reduce ? "" : "animate-pulse"}`}
      />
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
      className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-[#b7ade6] via-[#6a66f4] to-[#5f7ae8] shadow-[0_0_14px_rgba(106,102,244,0.7)]"
    />
  );
}

/**
 * Site-wide blur reveal, modelled on the Aavija `data-fx` system.
 * Elements that start below the fold get a blur + lift that clears as they
 * enter the viewport. Nothing is hidden until this runs, so content stays
 * visible without JS.
 */
export function SiteFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const selector = [
      "main h2",
      "main h3",
      ".glass-card",
      'main [class*="rounded-[40px]"]',
      'main [class*="rounded-[50px]"]',
      'main [class*="rounded-[60px]"]',
      'main [class*="rounded-[36px]"]',
      'main [class*="rounded-[3rem]"]',
      "main footer",
    ].join(",");

    const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fx-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
    );

    els.forEach((el, i) => {
      if (el.classList.contains("fx-reveal")) return;
      if (el.querySelector("[data-word-reveal]")) return;
      const rect = el.getBoundingClientRect();
      // Only arm elements that start below the fold, so nothing flashes on load.
      if (rect.top <= window.innerHeight * 0.85) return;
      el.classList.add("fx-reveal");
      el.style.setProperty("--fx-d", `${(i % 5) * 70}ms`);
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  return null;
}
