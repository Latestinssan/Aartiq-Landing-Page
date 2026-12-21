"use client";

import { Navbar } from "@/components/Navbar";
import { auth } from "@/lib/firebase";
import { useEffect, useState } from "react";
import { Download, ExternalLink, Smartphone, Copy, Check } from "lucide-react";

const SOURCE_URL = "https://aartiq.ponsrischool.in/altstore/source.json";
const ALTSTORE_URL = `altstore://source?url=${encodeURIComponent(SOURCE_URL)}`;

export default function AltStorePage() {
  const [user, setUser] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    auth.onAuthStateChanged((u) => setUser(u));
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SOURCE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <div className="min-h-screen bg-[#03040b] text-white font-outfit">
      <Navbar onOpenAuth={() => {}} user={user} />
      <main className="pt-32 pb-20 px-6 sm:px-12 lg:px-16 max-w-4xl mx-auto">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/5 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-sky-400">
          <Smartphone size={14} /> iOS Sideload
        </div>
        <h1 className="text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-none mb-6">
          Aartiq for <span className="bg-gradient-to-r from-sky-400 to-indigo-500 bg-clip-text text-transparent">AltStore.</span>
        </h1>
        <p className="text-lg text-white/45 max-w-2xl leading-relaxed mb-12">
          Aartiq’s iOS companion is distributed as an unsigned <code className="text-white/70">.ipa</code> on GitHub Releases.
          Add this source to AltStore to install and receive updates.
        </p>

        <div className="flex flex-wrap gap-4 mb-14">
          <a
            href={ALTSTORE_URL}
            className="inline-flex items-center gap-3 rounded-2xl bg-sky-500 px-8 py-4 text-sm font-black uppercase tracking-[0.2em] text-black hover:bg-sky-400 transition"
          >
            <Download size={18} /> Add to AltStore
          </a>
          <a
            href={SOURCE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-sm font-black uppercase tracking-[0.2em] text-white/70 hover:text-white hover:bg-white/10 transition"
          >
            View Source JSON <ExternalLink size={16} />
          </a>
        </div>

        <div className="rounded-[32px] border border-white/5 bg-white/[0.02] p-8 mb-8">
          <p className="text-[10px] font-black uppercase tracking-[0.35em] text-white/30 mb-4">Source URL</p>
          <div className="flex items-center gap-3">
            <code className="flex-1 overflow-x-auto rounded-2xl border border-white/10 bg-[#06080f] p-4 text-[12px] text-sky-100/80">{SOURCE_URL}</code>
            <button onClick={copy} className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/50 hover:text-sky-400 transition" aria-label="Copy source URL">
              {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
            </button>
          </div>
        </div>

        <div className="rounded-[32px] border border-white/5 bg-white/[0.02] p-8">
          <p className="text-[10px] font-black uppercase tracking-[0.35em] text-white/30 mb-6">How to install</p>
          <ol className="space-y-4 text-sm text-white/55">
            <li><span className="text-sky-400 font-bold mr-2">1.</span>Install <a className="text-sky-400 underline underline-offset-4" href="https://altstore.io" target="_blank" rel="noreferrer">AltStore</a> on your device.</li>
            <li><span className="text-sky-400 font-bold mr-2">2.</span>Tap <strong className="text-white/80">Add to AltStore</strong> above, or copy the source URL and add it in AltStore → Sources.</li>
            <li><span className="text-sky-400 font-bold mr-2">3.</span>Install Aartiq from the source. AltStore will sign and install the IPA.</li>
          </ol>
          <p className="mt-6 text-xs text-white/25">The iOS build is unsigned and distributed for sideloading. You need an Apple ID with AltStore.</p>
        </div>
      </main>
    </div>
  );
}
