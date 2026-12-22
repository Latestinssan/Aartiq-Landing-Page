"use client";

import { useEffect, useRef } from "react";

const PAGES = [
  ["Understand", "A closed book is not an invitation."],
  ["Plan", "Being able to read it was never the same as being allowed to."],
  ["Explain", "The questions we don’t ask matter most."],
  ["Ask", "What happened to my private diary should never happen to a computer system."],
  ["Execute", "Stay 1 cm away. Then ask."],
  ["Result", "Tell me what you changed. Privacy should hold no surprises."],
];
const N = PAGES.length;
const CLOSE = 1.4; // final scroll units used to close the book again
const TOTAL = 1 + N * 1.6 + CLOSE;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

const face =
  "absolute inset-0 rounded-[8px_32px_32px_8px] border border-white/15 bg-white/[0.04] [backface-visibility:hidden] transition-[border-color,box-shadow,background-color] duration-300 group-data-[active=true]:border-[#7fd3ea] group-data-[active=true]:bg-[#3f78a4]/30 group-data-[active=true]:shadow-[0_0_45px_#6fbfe655]";
const leaf = "group absolute left-1/2 top-0 h-full w-[var(--w)] origin-left [transform-style:preserve-3d]";
const hand = { fontFamily: "var(--font-hand), 'Segoe Print', cursive" };

export function Diary() {
  const track = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLDivElement>(null);
  const leaves = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let now = 0;
    let raf = 0;

    const frame = () => {
      const t = track.current!;
      const goal = clamp(-t.getBoundingClientRect().top / (t.offsetHeight - innerHeight)) * TOTAL;
      now += (goal - now) * (calm ? 1 : 0.1);
      const open = ease(clamp(now));
      // once every page has turned, fold the book shut again
      const closing = ease(clamp((now - (TOTAL - CLOSE)) / CLOSE));
      const view = open * (1 - closing);
      book.current!.style.transform = `translateX(${(view - 1) * 25}%) rotateX(${40 - 22 * view}deg) rotateZ(${-10 + 6 * view}deg)`;
      const [cover, ...pages] = leaves.current as HTMLDivElement[];
      cover.style.transform = `translateZ(${14 * (1 - view) - N * 9 * view}px) translateY(${-12 * (1 - view)}px) rotateY(${-180 * view}deg)`;
      const turns = pages.map((_, i) => (i < N - 1 ? ease(clamp((now - 2 - i * 1.6) / 0.6)) : 0));
      const current = turns.reduce((a, b) => a + b, 0);

      pages.forEach((el, i) => {
        const turn = turns[i] * (1 - closing);
        const d = Math.max(0, i - current);
        const z = -d * 9 * (1 - turn) - (N - i) * 9 * turn + Math.sin(turn * Math.PI) * 90;
        el.style.transform = `translate3d(0, ${d * (11 - 4 * open) * (1 - turn)}px, ${z}px) rotateY(${-180 * turn}deg)`;
        el.dataset.active = String(closing === 0 && open > 0.9 && Math.round(current) === i);
        const text = el.querySelector<HTMLElement>("[data-text]")!;
        text.style.opacity = String(clamp(1 - d * 1.5) * (1 - closing));
        const chars = text.querySelectorAll<HTMLElement>("i");
        const shown = Math.round(clamp((now - 1 - i * 1.6) / 0.7) * chars.length);
        chars.forEach((c, j) => (c.style.opacity = j < shown ? "1" : "0"));
      });
      raf = requestAnimationFrame(frame);
    };

    // animate only while the diary is on screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) frame();
    });
    io.observe(track.current!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={track} style={{ height: `${TOTAL * 60 + 100}vh` }}>
      <div className="sticky top-0 grid h-svh place-items-center overflow-hidden [perspective:1700px] [--w:min(42vw,370px,60svh)]">
        {/* edge fades: blend the diary into the sections above and below without dimming the book */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-[#03040b] via-[#03040b]/60 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-[#03040b] via-[#03040b]/60 to-transparent" />
        <div ref={book} aria-hidden className="relative h-[calc(var(--w)*0.92)] w-[calc(var(--w)*2)] [transform-style:preserve-3d]">
          <div ref={(el) => { leaves.current[0] = el; }} className={leaf}>
            <div className={`${face} grid place-content-center text-center text-[length:calc(var(--w)*0.17)] leading-none text-white`} style={hand}>
              My diary
              <span className="mt-3 text-[0.42em] text-[#7fd3ea]">please ask first</span>
            </div>
            <div className={`${face} [border-radius:32px_8px_8px_32px] [transform:rotateY(180deg)]`} />
          </div>
          {PAGES.map(([step, line], i) => (
            <div key={step} ref={(el) => { leaves.current[i + 1] = el; }} className={leaf}>
              <div className={face}>
                <div data-text className="grid h-full place-content-center px-[10%] pt-[8%] text-center text-[length:calc(var(--w)*0.1)] leading-tight text-white" style={hand}>
                  <span className="absolute left-[10%] top-[8%] font-mono text-[10px] uppercase tracking-[0.4em] text-white/60">0{i + 1} · {step}</span>
                  <p>
                    {line.split(" ").map((word, w) => (
                      <span key={w}>
                        <span className="inline-block">
                          {[...word].map((c, j) => <i key={j} className="not-italic opacity-0">{c}</i>)}
                        </span>{" "}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
              <div className={`${face} [border-radius:32px_8px_8px_32px] [transform:rotateY(180deg)]`} />
            </div>
          ))}
        </div>
        <ul className="sr-only">{PAGES.map(([step, line]) => <li key={step}>{line}</li>)}</ul>
      </div>
    </div>
  );
}
