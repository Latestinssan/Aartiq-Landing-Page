"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
  useInView,
  MotionValue,
} from "framer-motion";
import { ArrowRight, Cpu, ListChecks, MessageSquare, ShieldCheck, Zap } from "lucide-react";
import { Typewriter, WordReveal } from "./AnimatedText";
import { GradientBackground } from "./GradientBackground";
import { TechMarquee } from "./DepthSections";

const HEADLINE = ["For", "Questions", "That", "Matter."];

const LOOP_CARDS = [
  { icon: ListChecks, label: "Plan", text: "Breaks the task into steps", side: "left", top: "24%" },
  { icon: MessageSquare, label: "Explain", text: "Says what it intends to do", side: "left", top: "52%" },
  { icon: ShieldCheck, label: "Ask", text: "Waits for your permission", side: "right", top: "18%" },
  { icon: Zap, label: "Execute", text: "Runs through controlled capabilities", side: "right", top: "48%" },
] as const;

/* Animated agent chat, drawn over the empty sidebar area of the real screenshot.
   Everything is sized in cqw so it scales with the window. */
function AgentDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15%" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce) {
      setStep(4);
      return;
    }
    if (!inView) return;
    const t = setTimeout(() => setStep((s) => (s >= 4 ? 0 : s + 1)), step === 4 ? 3800 : step === 0 ? 1500 : 2200);
    return () => clearTimeout(t);
  }, [step, inView, reduce]);

  const pop = { initial: { opacity: 0, y: 14, scale: 0.97 }, animate: { opacity: 1, y: 0, scale: 1 } };

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute hidden flex-col justify-end gap-[0.7em] overflow-hidden md:flex"
      style={{ left: "75.6%", top: "33.5%", width: "23.2%", height: "49.5%", fontSize: "0.78cqw" }}
    >
      <motion.div key={`u${step === 0}`} {...pop} className="self-end rounded-[1em] bg-white/10 px-[1.1em] py-[0.8em] text-white/90">
        <Typewriter phrases={["Organize my Downloads folder"]} loop={false} hold={600} typeSpeed={38} deleteSpeed={0} caretClassName="bg-white/70" />
      </motion.div>

      {step >= 1 && (
        <motion.div {...pop} className="rounded-[1em] border border-sky-400/20 bg-sky-400/[0.06] p-[1.1em] text-white/80">
          <p className="mb-[0.5em] font-mono text-[0.85em] font-bold uppercase tracking-[0.25em] text-sky-300">Plan</p>
          <p>→ Scan /Downloads</p>
          <p>→ Group files by type</p>
          <p>→ Move into folders</p>
        </motion.div>
      )}

      {step >= 2 && (
        <motion.div {...pop} className="rounded-[1em] border border-cyan-300/40 bg-cyan-400/10 p-[1.1em] text-white/90">
          <p className="mb-[0.5em] font-mono text-[0.85em] font-bold uppercase tracking-[0.25em] text-cyan-300">Ask</p>
          <p>Aartiq wants to read and move files in /Downloads.</p>
          <div className="mt-[0.8em] flex gap-[0.6em]">
            <span className={`rounded-full px-[1.1em] py-[0.45em] font-bold ${step >= 3 ? "bg-emerald-400 text-black" : "bg-white text-black animate-pulse"}`}>
              {step >= 3 ? "Allowed ✓" : "Allow once"}
            </span>
            {step < 3 && <span className="rounded-full border border-white/20 px-[1.1em] py-[0.45em] text-white/70">Deny</span>}
          </div>
        </motion.div>
      )}

      {step === 3 && (
        <motion.div {...pop} className="rounded-[1em] bg-white/[0.06] p-[1.1em] text-white/70">
          <p className="mb-[0.6em]">Executing…</p>
          <div className="h-[0.45em] overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-violet-400" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 1.9, ease: "easeInOut" }} />
          </div>
        </motion.div>
      )}

      {step >= 4 && (
        <motion.div {...pop} className="rounded-[1em] border border-emerald-400/30 bg-emerald-400/10 px-[1.1em] py-[0.8em] text-emerald-200">
          ✓ 184 files sorted into 6 folders
        </motion.div>
      )}
    </div>
  );
}

function AppWindow() {
  return (
    <div className="relative" style={{ containerType: "inline-size" }}>
      <Image
        src="/aartiq-app.webp"
        alt="Aartiq browser with the autonomous AI assistant sidebar"
        width={2400}
        height={1408}
        priority
        draggable={false}
        sizes="(min-width: 1280px) 1180px, 92vw"
        className="h-auto w-full select-none drop-shadow-[0_50px_90px_rgba(56,189,248,0.25)]"
      />
      <AgentDemo />
    </div>
  );
}

function FloatCard({ p, item }: { p: MotionValue<number>; item: (typeof LOOP_CARDS)[number] }) {
  const dir = item.side === "left" ? 1 : -1;
  const x = useTransform(p, [0.4, 0.78], [140 * dir, 0]);
  const z = useTransform(p, [0.4, 0.78], [-260, 70]);
  const opacity = useTransform(p, [0.42, 0.7], [0, 1]);
  const Icon = item.icon;
  const pos =
    item.side === "left"
      ? { left: "calc(50% - min(46vw, 590px) - 70px)" }
      : { left: "calc(50% + min(46vw, 590px) - 150px)" };
  return (
    <motion.div
      style={{ x, z, opacity, rotateY: dir * 16, top: item.top, ...pos }}
      className="absolute hidden w-[210px] items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-4 shadow-[0_30px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl min-[1500px]:flex"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400/30 to-violet-400/30 text-sky-200">
        <Icon size={20} />
      </span>
      <span>
        <span className="block text-sm font-bold text-white">{item.label}</span>
        <span className="block text-[11px] leading-snug text-white/50">{item.text}</span>
      </span>
    </motion.div>
  );
}

export function ScrollScene() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.35 });

  const rotateX = useTransform(p, [0, 0.62], [reduce ? 0 : 72, 0]);
  const rotateY = useTransform(p, [0, 0.62], [reduce ? 0 : -9, 0]);
  const rotateZ = useTransform(p, [0, 0.62], [reduce ? 0 : 3, 0]);
  const scale = useTransform(p, [0, 0.62], [reduce ? 1 : 0.55, 1]);
  const y = useTransform(p, [0, 0.62], [reduce ? "44vh" : "78vh", reduce ? "44vh" : "-10vh"]);
  const z = useTransform(p, [0, 0.62], [reduce ? 0 : -320, 0]);
  const blur = useTransform(p, [0, 0.34, 0.62], [reduce ? 0 : 9, 3, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  const glow = useTransform(p, [0, 0.55], [0.2, 0.95]);
  const imgOpacity = useTransform(p, [0, 0.12, 0.32], [0, 0.55, 1]);
  const textOpacity = useTransform(p, [0, 0.22], [1, reduce ? 1 : 0]);
  const textY = useTransform(p, [0, 0.22], [0, reduce ? 0 : -70]);
  const hint = useTransform(p, [0, 0.08], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), { stiffness: 120, damping: 18 });
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), { stiffness: 120, damping: 18 });

  return (
    <div ref={ref} className={reduce ? "relative" : "relative h-[320vh]"}>
      <div
        className={reduce ? "relative min-h-[135vh] overflow-hidden" : "sticky top-0 h-screen overflow-hidden"}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
      >
        {/* bright periwinkle cover; the rest of the page keeps the aurora gradients.
            The mask fades the cover into the dark main gradient at the bottom. */}
        <div className="absolute inset-0 z-0 [mask-image:linear-gradient(to_bottom,black_72%,transparent_100%)]">
          <GradientBackground theme="periwinkle" speed={0.9} grain={0.03} />
        </div>
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_16%,rgba(3,4,11,0.42),transparent_62%)]" />

        {/* headline block */}
        <motion.div style={{ opacity: textOpacity, y: textY }} className="relative z-20 mx-auto flex max-w-5xl flex-col items-center px-6 pt-[10vh] text-center">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 120, damping: 14 }} className="float-y mb-6 flex h-24 w-24 items-center justify-center">
            <Image src="/logo-transparent.png" alt="Aartiq" width={40} height={40} className="h-20 w-20 object-contain drop-shadow-[0_14px_34px_rgba(56,189,248,0.45)]" priority />
          </motion.div>

          <h1 className="text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[1.02] tracking-tight text-white">
            <WordReveal text={HEADLINE.join(" ")} delay={0.2} stagger={0.1} shineLast />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-5 flex min-h-[3.5em] max-w-2xl items-start justify-center text-base text-white/60 sm:min-h-[2.5em] sm:text-lg"
          >
            <Typewriter
              phrases={[
                "An open-source AI browser.",
                "It plans, explains, asks permission, then executes.",
                "For questions that matter.",
              ]}
            />
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }} className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/downloads" className="group flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-sky-300">
              Download <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/docs" className="rounded-full border border-white/15 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20">
              Documentation
            </Link>
            <Link href="/mcp-settings" className="flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-6 py-3.5 text-sm font-semibold text-sky-300 transition hover:bg-sky-400/20">
              <Cpu size={15} /> MCP Setup
            </Link>
          </motion.div>
          <div className="w-full [&>div]:py-5">
            <TechMarquee />
          </div>
        </motion.div>

        {/* 3D stage */}
        <div className="absolute inset-0 z-10" style={{ perspective: 1800 }}>
          <motion.div style={{ x: "-50%", y, z, scale, rotateX, rotateY, rotateZ, filter, transformOrigin: "50% 0%" }} className="absolute left-1/2 top-[18vh] w-[min(92vw,1180px)] select-none will-change-transform [transform-style:preserve-3d]">
            <motion.div style={{ rotateX: tiltX, rotateY: tiltY }} className="relative [transform-style:preserve-3d]">
              <motion.div style={{ opacity: glow }} className="absolute -inset-10 -z-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.55),rgba(56,189,248,0.25)_45%,transparent_70%)] blur-3xl" />
              <motion.div style={{ opacity: imgOpacity }}>
                <AppWindow />
              </motion.div>
            </motion.div>
          </motion.div>
          {!reduce && LOOP_CARDS.map((c) => <FloatCard key={c.label} p={p} item={c} />)}
        </div>

        {!reduce && (
          <motion.div style={{ opacity: hint }} className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2 text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">
            Scroll
          </motion.div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-64 bg-gradient-to-t from-[#03040b] via-[#03040b]/70 to-transparent" />
      </div>
    </div>
  );
}
