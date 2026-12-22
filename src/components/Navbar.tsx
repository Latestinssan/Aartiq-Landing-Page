"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { APP_INFO } from "@/lib/version";
import { Github } from "lucide-react";

export const Navbar = ({ onOpenAuth, user }: { onOpenAuth: () => void, user: any }) => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "GitHub", href: APP_INFO.github, external: true },
    { label: "Docs", href: "/docs" },
  ];

  return (
    <nav className="fixed inset-x-0 top-0 z-[70] px-4 pt-3 sm:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-6 rounded-2xl border px-5 py-3 transition-all duration-300 ${
          scrolled
            ? "border-white/10 bg-[#080b11]/70 shadow-[0_18px_50px_-18px_rgba(0,229,255,0.28)] backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link href="/" className="group flex items-center gap-3 cursor-pointer">
          <Image
            src="/logo-transparent.png"
            alt={`${APP_INFO.name} Logo`}
            width={44}
            height={44}
            className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            priority
          />
          <span className="flex flex-col">
            <span className="text-xl font-black leading-none tracking-tight">
              {APP_INFO.name}
              <span className="ml-0.5 align-super text-[0.5em] font-bold text-sky-300/80">™</span>
            </span>
            <span className="mt-1 text-[9px] font-bold uppercase tracking-widest text-sky-400/60">
              For Questions That Matter
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const active = !item.external && pathname === item.href;
            const className = `relative text-sm font-semibold transition-colors after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-gradient-to-r after:from-sky-400 after:to-violet-500 after:transition-transform hover:text-cyan-300 hover:after:scale-x-100 ${
              active ? "text-cyan-300 after:scale-x-100" : "text-slate-300"
            }`;
            return item.external ? (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} href={item.href} className={className}>
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={APP_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.25em] text-white/60 transition hover:border-cyan-400/40 hover:text-white"
          >
            <Github size={15} />
            Star
          </a>
          <Link
            href="/docs"
            className="hidden rounded-xl bg-gradient-to-r from-[#aab4f7] to-[#5f7ae8] px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.25em] text-slate-950 shadow-lg shadow-[#5f7ae8]/25 transition hover:from-[#c3caf9] hover:to-[#6a66f4] sm:block"
          >
            Docs
          </Link>
        </div>
      </div>
    </nav>
  );
};
