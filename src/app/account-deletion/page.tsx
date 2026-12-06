import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Trash2, ShieldCheck, Smartphone, Mail, CheckCircle2, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Account & Data Deletion",
  description:
    "Request deletion of your Aartiq account and associated cloud sync data, or learn how to clear local data on Android, iOS, and Desktop.",
  alternates: {
    canonical: "https://aartiq.ponsrischool.in/account-deletion",
  },
};

export default function AccountDeletionPage() {
  return (
    <div className="min-h-screen bg-[#03040b] text-white font-outfit">
      <div className="mx-auto max-w-4xl px-6 py-12 lg:px-12 lg:py-20">
        {/* Back Links */}
        <div className="mb-12 flex flex-wrap items-center gap-6 text-sm font-medium text-white/40">
          <Link
            href="/"
            className="inline-flex items-center gap-2 transition hover:text-sky-400"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <Link
            href="/privacy"
            className="inline-flex items-center gap-2 transition hover:text-sky-400"
          >
            Privacy Policy
          </Link>
        </div>

        {/* Header */}
        <div className="mb-16">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/10 border border-rose-500/20">
              <Trash2 size={24} className="text-rose-400" />
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tight">Account &amp; Data Deletion</h1>
              <p className="mt-1 text-sm text-white/40">
                Aartiq (Android <code className="text-sky-400">com.aartiq</code> · Desktop · iOS) · Developer: Latestinssan / Ponsri School
              </p>
            </div>
          </div>
          <p className="max-w-3xl text-lg font-medium leading-relaxed text-white/50">
            Aartiq works in <strong className="text-white/80">Guest Mode</strong> without an account. If you
            chose to sign in with Google or Email/Password for optional Cloud Sync, you can permanently delete
            your account and all associated cloud data using the steps below.
          </p>
        </div>

        <div className="space-y-12">
          {/* 1. Request Account Deletion */}
          <section>
            <h2 className="mb-6 flex items-center gap-3 text-2xl font-black">
              <Mail size={22} className="text-sky-400" />
              1. Request Account &amp; Cloud Data Deletion
            </h2>
            <div className="glass-card p-8 space-y-5 text-white/70 leading-relaxed">
              <p>
                To permanently delete your Aartiq Firebase account and all synced cloud records, send an email
                from your registered account address (or include your account email / Firebase UID) to:
              </p>
              <div className="rounded-2xl border border-sky-500/20 bg-sky-500/5 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-sky-400">Deletion Support Email</p>
                  <p className="text-lg font-bold text-white mt-1">support@ponsrischool.in</p>
                  <p className="text-xs text-white/45 mt-1">Subject: Aartiq Account Deletion Request</p>
                </div>
                <a
                  href="mailto:support@ponsrischool.in?subject=Aartiq%20Account%20Deletion%20Request&body=Please%20permanently%20delete%20my%20Aartiq%20account%20and%20all%20associated%20cloud%20sync%20data.%0A%0ARegistered%20Email%3A%20%0AOptional%20Notes%3A%20"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-rose-400"
                >
                  <Trash2 size={16} />
                  Request Account Deletion
                </a>
              </div>
            </div>
          </section>

          {/* 2. Clear Local App Data */}
          <section>
            <h2 className="mb-6 flex items-center gap-3 text-2xl font-black">
              <Smartphone size={22} className="text-purple-400" />
              2. Remove Local Data on Your Device
            </h2>
            <div className="glass-card p-8 space-y-4 text-white/60 leading-relaxed">
              <p>
                Because Aartiq is local-first, browsing history, bookmarks, Master PINs, and pairing tokens
                are stored directly on your device:
              </p>
              <ol className="list-decimal list-inside space-y-3 text-white/70">
                <li>
                  Open <strong className="text-white">Aartiq → Settings</strong> and tap{" "}
                  <strong className="text-white">Sign out</strong> to disconnect your Google/Firebase session.
                </li>
                <li>
                  On Android, go to <strong className="text-white">Settings → Apps → Aartiq → Storage &amp; cache → Clear storage</strong>{" "}
                  (or uninstall the app) to erase all local tabs, bookmarks, Android Keystore pairing tokens, and Master PINs.
                </li>
                <li>
                  On Desktop, delete local app data or remove <code className="text-sky-400">~/.aartiq-*</code> token files.
                </li>
              </ol>
            </div>
          </section>

          {/* 3. What Data Is Deleted vs Retained */}
          <section>
            <h2 className="mb-6 flex items-center gap-3 text-2xl font-black">
              <CheckCircle2 size={22} className="text-emerald-400" />
              3. Data Deleted &amp; Retention Policy
            </h2>
            <div className="glass-card p-8 space-y-6 text-white/60 leading-relaxed">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-400 mb-3">
                  Permanently Deleted
                </h3>
                <ul className="space-y-2.5">
                  {[
                    "Firebase Authentication profile (UID, email address, display name, profile photo URL)",
                    "Firebase Realtime Database cloud sync entries (device pairing metadata, encrypted session snapshots)",
                    "All local tabs, browsing history, bookmarks, and pairing tokens when cleared or uninstalled",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-amber-400 mb-3 flex items-center gap-2">
                  <Clock size={15} />
                  Retention &amp; Processing Timeline
                </h3>
                <p>
                  Verified deletion requests are processed within <strong className="text-white/80">7 business days</strong>{" "}
                  (and no later than <strong className="text-white/80">30 days</strong>). Aartiq does not retain personal
                  backups after deletion; only standard Google Play / Firebase infrastructure logs governed by Google&apos;s
                  policies may persist temporarily.
                </p>
              </div>
            </div>
          </section>

          {/* 4. Contact */}
          <section>
            <div className="glass-card p-6 flex flex-wrap items-center justify-between gap-4 text-sm text-white/50">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-sky-400" />
                <span>Questions? Contact <a href="mailto:support@ponsrischool.in" className="text-sky-400 hover:underline">support@ponsrischool.in</a></span>
              </div>
              <Link href="/privacy" className="text-sky-400 hover:underline">
                Read full Privacy Policy →
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
