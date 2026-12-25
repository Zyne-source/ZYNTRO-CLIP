"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, AudioWaveform, Clapperboard, KeyRound, LockKeyhole, ShieldCheck, Sparkles, Zap } from "lucide-react";

function getDeviceId() {
  const storageKey = "zyntro_device_id";
  let id = localStorage.getItem(storageKey);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(storageKey, id);
  }
  return id;
}

export default function Home() {
  const router = useRouter();
  const [license, setLicense] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function activate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    if (!license.trim()) {
      setNotice("Masukkan license key terlebih dahulu.");
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/license/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ licenseKey: license.trim(), deviceId: getDeviceId() })
      });
      const data = await response.json();
      if (!response.ok) {
        setNotice(data.error || "Aktivasi gagal. Coba lagi.");
        return;
      }
      router.push(data.redirectTo || "/dashboard");
    } catch {
      setNotice("Tidak dapat terhubung ke server. Periksa koneksi internet.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden px-5 py-7 sm:px-8">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <span className="brand-mark"><AudioWaveform size={21} /></span>
          <span className="text-lg font-semibold tracking-tight">zyntro<span className="text-violet-300">.</span>clip</span>
        </a>
        <div className="glass-pill hidden items-center gap-2 px-4 py-2 text-xs text-white/60 sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
          PRIVATE ACCESS
        </div>
      </header>

      <section className="relative z-10 mx-auto grid min-h-[82vh] max-w-6xl items-center gap-14 py-14 lg:grid-cols-[1.05fr_.95fr]">
        <div className="max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-400/[0.08] px-4 py-2 text-xs font-medium tracking-wide text-violet-200">
            <Sparkles size={14} /> YOUR CREATIVE WORKSPACE
          </div>
          <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl">
            Make every
            <span className="block gradient-text">second count.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-white/50">
            Turn long-form videos into scroll-stopping short clips. Your next great edit starts here.
          </p>
          <div className="mt-10 grid max-w-md grid-cols-2 gap-3">
            <div className="feature-chip"><Clapperboard size={17} /><span>Smart clipping</span></div>
            <div className="feature-chip"><Zap size={17} /><span>Fast workflow</span></div>
            <div className="feature-chip"><AudioWaveform size={17} /><span>Auto captions</span></div>
            <div className="feature-chip"><ShieldCheck size={17} /><span>Private access</span></div>
          </div>
          <div className="mt-12 hidden items-center gap-3 text-xs text-white/30 sm:flex">
            <span className="h-px w-10 bg-white/20" /> BUILT FOR CREATORS
          </div>
        </div>

        <div className="mx-auto w-full max-w-md">
          <div className="activation-card">
            <div className="mb-8 flex items-start justify-between">
              <div>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-400/10 text-violet-200">
                  <KeyRound size={20} />
                </div>
                <h2 className="text-2xl font-semibold tracking-tight">Welcome back.</h2>
                <p className="mt-2 text-sm text-white/45">Enter your license key to unlock Zyntro Clip.</p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] tracking-widest text-white/40">ACCESS</span>
            </div>

            <form onSubmit={activate}>
              <label htmlFor="license" className="mb-2 block text-xs font-medium text-white/65">LICENSE KEY</label>
              <div className="key-input-wrap">
                <LockKeyhole size={17} className="shrink-0 text-violet-200/70" />
                <input
                  id="license"
                  value={license}
                  onChange={(e) => { setLicense(e.target.value); setNotice(""); }}
                  type={showKey ? "text" : "password"}
                  placeholder="XXXX-XXXX-XXXX-XXXX"
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent text-sm tracking-wider text-white outline-none placeholder:text-white/20"
                />
                <button type="button" onClick={() => setShowKey(!showKey)} className="text-[11px] text-white/35 transition hover:text-white/75">
                  {showKey ? "HIDE" : "SHOW"}
                </button>
              </div>
              <button className="primary-button mt-5 w-full disabled:cursor-wait disabled:opacity-60" type="submit" disabled={busy}>
                <span>{busy ? "Checking license..." : "Continue to workspace"}</span><ArrowRight size={17} />
              </button>
              {notice && <p role="status" className="mt-3 rounded-xl border border-violet-300/15 bg-violet-400/[0.07] px-3 py-2 text-xs text-violet-100/80">{notice}</p>}
            </form>

            <div className="my-7 flex items-center gap-3 text-[10px] uppercase tracking-[.18em] text-white/20">
              <span className="h-px flex-1 bg-white/10" /> protected workspace <span className="h-px flex-1 bg-white/10" />
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
              <ShieldCheck size={17} className="mt-0.5 shrink-0 text-emerald-300/70" />
              <p className="text-xs leading-5 text-white/40">Your license is checked securely on our server. Never share your key with anyone.</p>
            </div>
            <p className="mt-6 text-center text-xs text-white/35">Don’t have a key? <span className="text-violet-200">Contact the owner</span></p>
          </div>
          <p className="mt-5 text-center text-[10px] tracking-wider text-white/20">ZYNTRO CLIP · PRIVATE CREATOR ACCESS</p>
        </div>
      </section>
    </main>
  );
}
