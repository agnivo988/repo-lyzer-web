import InstallTerminal from "@/components/InstallTerminal";

export default function InstallPage() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />

      {/* Page Content */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-32">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-bold mb-6">Installation</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Follow these steps to install Repo-lyzer on your system. The process
            is fast, simple, and designed for developers.
          </p>
        </div>

        {/* Install Terminal */}
        <InstallTerminal />

        {/* Footer Hint */}
        <div className="text-center mt-16 text-slate-500 text-sm">
          After installation, run{" "}
          <span className="text-emerald-400 font-mono">repo-lyzer --help</span>{" "}
          to get started.
        </div>
      </section>
    </main>
  );
}
