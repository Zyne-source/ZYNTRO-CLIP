import { AudioWaveform, Clapperboard, FolderOpen, Sparkles, UploadCloud } from "lucide-react";

export default function DashboardPage() {
  return (
    <main className="min-h-screen px-5 py-7 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="brand-mark"><AudioWaveform size={21} /></span>
            <span className="text-lg font-semibold">zyntro<span className="text-violet-300">.</span>clip</span>
          </div>
          <span className="glass-pill px-4 py-2 text-xs text-emerald-300">LICENSE SESSION ACTIVE</span>
        </header>
        <section className="mt-16">
          <p className="text-xs tracking-[.22em] text-violet-200/70">YOUR WORKSPACE</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Let’s make something <span className="gradient-text">great.</span></h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/45">Your creator workspace is ready. Video processing tools will appear here as they are connected.</p>
        </section>
        <section className="mt-12 grid gap-4 sm:grid-cols-2">
          <div className="activation-card">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-400/10 text-violet-200"><UploadCloud size={20}/></div>
            <h2 className="mt-6 text-xl font-semibold">Create clips</h2>
            <p className="mt-2 text-sm leading-6 text-white/45">Upload a video and prepare it for short-form editing.</p>
            <button disabled className="primary-button mt-6 w-full cursor-not-allowed opacity-50"><span>Upload video · Coming soon</span><Clapperboard size={16}/></button>
          </div>
          <div className="activation-card">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-400/10 text-violet-200"><FolderOpen size={20}/></div>
            <h2 className="mt-6 text-xl font-semibold">Recent projects</h2>
            <p className="mt-2 text-sm leading-6 text-white/45">Your saved edits and generated clips will be collected here.</p>
            <div className="mt-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-white/35"><Sparkles size={15}/> No projects yet</div>
          </div>
        </section>
      </div>
    </main>
  );
}
