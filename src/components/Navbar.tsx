"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { APP_INFO } from "@/lib/version";
import { Github } from "lucide-react";

export const Navbar = ({ onOpenAuth, user }: { onOpenAuth: () => void, user: any }) => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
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
    <nav className={`fixed inset-x-0 top-0 z-[70] transition-colors duration-300 ${scrolled ? "bg-black" : "px-4 pt-3 sm:px-6"}`}>
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 transition-all duration-300 ${
          scrolled
            ? ""
            : "rounded-2xl bg-transparent"
        }`}
      >
        <Link href="/" className="group flex items-center cursor-pointer">
          <span className="shine-text bg-[linear-gradient(90deg,#b7ade6,#6a66f4,#5f7ae8,#b7ade6)] bg-clip-text text-2xl font-black leading-none tracking-tight text-transparent">
            {APP_INFO.name}
            <span className="shine-text ml-0.5 inline-block bg-[linear-gradient(90deg,#b7ade6,#6a66f4,#5f7ae8,#b7ade6)] bg-clip-text align-super text-[0.5em] font-bold text-transparent">
              ™
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isDocs = item.label === "Docs";
            const active = !item.external && pathname === item.href;
            const className = `relative text-sm font-semibold transition-colors after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:transition-transform hover:after:scale-x-100 ${
              isDocs
                ? "text-cyan-300 after:bg-gradient-to-r after:from-sky-400 after:to-violet-500 hover:text-cyan-200"
                : "text-white after:bg-white hover:text-white"
            } ${active ? "after:scale-x-100" : ""}`;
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
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.25em] text-white transition hover:border-cyan-400/40 hover:text-white"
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
