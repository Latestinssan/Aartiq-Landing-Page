"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  MotionValue,
} from "framer-motion";
import { ArrowRight, Bot } from "lucide-react";
import { WordReveal } from "./AnimatedText";
import { GradientBackground } from "./GradientBackground";

/* ---------- Built-with marquee ---------- */
const STACK = ["Electron", "Next.js", "TypeScript", "Ollama", "Flutter", "Firebase", "Tesseract OCR"];

export function TechMarquee() {
  return (
    <div className="py-10 text-center">
      <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.4em] text-white/35">Built with</p>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="marquee flex w-max gap-16">
          {[...STACK, ...STACK].map((s, i) => (
            <span key={i} className="text-2xl font-semibold tracking-tight text-white/45 sm:text-3xl">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- The Aartiq Loop: 3D exploded layer stack ---------- */
const LOOP = [
  ["Understand", "Reads the page, your request and the context around it."],
  ["Plan", "Breaks the task into steps you can inspect."],
  ["Explain", "Says what it intends to do, in plain words."],
  ["Ask", "Pauses for permission whenever an action needs it."],
  ["Execute", "Runs only through controlled capabilities."],
  ["Result", "Reports what changed, so nothing is a surprise."],
] as const;

function Layer({ i, spread, active, step }: { i: number; spread: MotionValue<number>; active: number; step: number }) {
  const z = useTransform(spread, [0, 1], [0, i * step]);
  const on = i === active;
  return (
    <motion.div
      style={{ z }}
      className={`absolute inset-0 rounded-[2rem] border backdrop-blur-md transition-all duration-500 ${
        on ? "border-cyan-300/70 bg-cyan-400/20 shadow-[0_0_70px_rgba(34,211,238,0.4)]" : "border-white/10 bg-white/[0.04]"
      }`}
    >
      <span className={`absolute left-6 top-5 font-mono text-[11px] font-black uppercase tracking-[0.3em] ${on ? "text-white" : "text-white/50"}`}>
        0{i + 1} · {LOOP[i][0]}
      </span>
    </motion.div>
  );
}

export function LoopStack() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22, mass: 0.4 });
  const [active, setActive] = useState(reduce ? 3 : 0);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useMotionValueEvent(p, "change", (v) => setActive(Math.min(5, Math.max(0, Math.floor(((v - 0.25) / 0.7) * 6)))));

  const spread = useTransform(p, [0, 0.3], [reduce ? 1 : 0, 1]);
  const rotateZ = useTransform(p, [0, 0.3], [reduce ? -18 : 0, -18]);
  const rotateX = useTransform(p, [0, 0.3, 1], [reduce ? 62 : compact ? 66 : 78, 62, 48]);
  const stackScale = useTransform(p, [0, 0.3, 1], [0.92, 1, 1.06]);

  return (
    <div ref={ref} id="loop" className={`scroll-mt-24 ${reduce ? "py-24" : "h-[260vh] lg:h-[330vh]"}`}>
      <div className={`${reduce ? "" : "sticky top-0 h-svh"} mx-auto grid max-w-6xl items-center gap-4 px-4 lg:gap-10 lg:px-2 lg:grid-cols-2`}>
        <div className="pt-16 lg:pt-0">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-purple-300">
            <Bot size={14} /> The Aartiq Loop
          </div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-6xl">
            <WordReveal text="Six steps." />{" "}
            <WordReveal text="One permission gate." className="text-cyan-300" delay={0.3} />
          </h2>
          <ul className="mt-5 space-y-2 lg:mt-8 lg:space-y-3">
            {LOOP.map(([t, d], i) => (
              <li key={t} className={`flex gap-4 transition-all duration-500 ${i === active ? "translate-x-2 opacity-100" : "opacity-30"}`}>
                <span className="font-mono text-sm text-cyan-300">0{i + 1}</span>
                <span>
                  <span className="block font-semibold text-white">{t}</span>
                  {i === active && <span className="block text-sm text-white/55">{d}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex h-[32vh] items-center justify-center [perspective:1000px] sm:h-[40vh] lg:h-[70vh] lg:[perspective:1400px]">
          <motion.div
            style={{ rotateX, rotateZ, scale: stackScale, transformStyle: "preserve-3d" }}
            className="relative h-[190px] w-[min(72vw,380px)] sm:h-[230px] lg:h-[280px] lg:w-[min(78vw,440px)]"
          >
            {LOOP.map((_, i) => (
              <Layer key={i} i={i} spread={spread} active={active} step={compact ? 34 : 64} />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Feature tiles with pointer tilt ---------- */
type Feature = { name: string; description: string; icon: ComponentType<{ size?: number }>; color: string };

function TiltCard({ f, i }: { f: Feature; i: number }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 200, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 200, damping: 18 });
  const glare = useTransform([mx, my], ([x, y]: number[]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(125,211,252,0.18), transparent 55%)`);
  const Icon = f.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: (i % 3) * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 900 }}
    >
      <motion.div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          mx.set(0.5);
          my.set(0.5);
        }}
        style={{ rotateX, rotateY, background: glare, transformStyle: "preserve-3d" }}
        className="h-full rounded-[2rem] border border-white/10 bg-[#0a0c10]/60 p-8 backdrop-blur"
      >
        <div style={{ transform: "translateZ(50px)" }} className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${f.color} text-white shadow-2xl`}>
          <Icon size={28} />
        </div>
        <h3 style={{ transform: "translateZ(30px)" }} className="mb-3 text-xl font-semibold text-white">
          {f.name}
        </h3>
        <p style={{ transform: "translateZ(15px)" }} className="text-sm leading-relaxed text-white/45">
          {f.description}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function FeatureTiles({ items }: { items: Feature[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f, i) => (
        <TiltCard key={f.name} f={f} i={i} />
      ))}
    </div>
  );
}

/* ---------- Closing CTA ---------- */
export function ClosingCta() {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 bg-black">
      <div className="closing-stage relative isolate flex items-center justify-center overflow-hidden px-6 py-24 text-center">
        <div className="closing-color-field pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <GradientBackground theme="periwinkle" speed={0.8} grain={0.03} interactive />
        </div>
        <div aria-hidden="true" className="closing-depth pointer-events-none absolute inset-0 -z-10" />
        <div className="relative z-10">
          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            <WordReveal text="Start browsing with Aartiq" shineLast />
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">Open source. Local-first. It asks before it acts.</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/downloads" className="group flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black shadow-[0_18px_50px_-18px_rgba(255,255,255,0.45)] transition hover:bg-white/90">
              Download <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/docs" className="rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20">
              Read the docs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
