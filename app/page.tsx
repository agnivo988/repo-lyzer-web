"use client";

import Downloads from "@/components/Downloads";
import InstallTerminal from "@/components/InstallTerminal";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const features = [
  {
    title: "Repository Analysis",
    desc: "Deep insights into code structure, LOC, complexity, and language breakdown.",
    art: `┌──────────────┐\n│ src/         │\n│  ├ api.ts    │\n│  ├ cli.ts    │\n│  └ utils.ts  │\n└──────────────┘`,
  },
  {
    title: "Smart Comparison",
    desc: "Compare repositories side-by-side and detect architectural differences.",
    art: `Repo A  ⇄  Repo B\n+12 files   -3 files`,
  },
  {
    title: "Blazing Fast CLI",
    desc: "Optimized Go-based engine delivers results in seconds.",
    art: `$ repo-lyzer analyze\n✔ done in 1.2s`,
  },
];

export default function LandingPage() {
  const trackerRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const router = useRouter();
  const [spot, setSpot] = useState({ x: 0, y: 0 });

  const openTerminal = () => router.push("/terminal");

  useEffect(() => {
    /*Spotlight */
    const move = (e: PointerEvent) => {
      setSpot({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("pointermove", move);

    /*Emoji Tracker */
    const updateTarget = (x: number, y: number) => {
      target.current.x = x;
      target.current.y = y;
    };

    const clickHandler = (e: MouseEvent) => {
      updateTarget(e.clientX, e.clientY);
    };

    const touchHandler = (e: TouchEvent) => {
      if (e.touches[0]) {
        updateTarget(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener("click", clickHandler);
    window.addEventListener("touchstart", touchHandler);

    let raf: number;
    const animate = () => {
      current.current.x += (target.current.x - current.current.x) * 0.25;
      current.current.y += (target.current.y - current.current.y) * 0.25;

      if (trackerRef.current) {
        trackerRef.current.style.transform = `
          translate3d(
            ${current.current.x - 18}px,
            ${current.current.y - 18}px,
            0
          )
        `;
      }

      raf = requestAnimationFrame(animate);
    };

    animate();

    /* ---------------- Cleanup ---------------- */
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("click", clickHandler);
      window.removeEventListener("touchstart", touchHandler);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <main className="relative overflow-hidden bg-black text-white">
      {/* Emoji Click Tracker */}
      <div
        ref={trackerRef}
        className="
          fixed top-0 left-0 z-50
          text-3xl md:text-4xl
          pointer-events-none
          select-none
          transition-transform
        "
      >
        👾
      </div>

      {/* Spotlight Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `radial-gradient(600px circle at ${spot.x}px ${spot.y}px, rgba(16,185,129,0.15), transparent 40%)`,
        }}
      />

      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-10 py-6 backdrop-blur border-b border-white/10">
        <h1 className="font-bold text-xl">Repo-lyzer(Beta)</h1>
        <div className="flex gap-6 text-sm text-slate-300">
          <Link href="#features">Features</Link>
          <Link href="/examples">Examples</Link>
          <Link href="/install">Install</Link>
          <Link href="/announcements">Announcements</Link>
          <Link href="https://github.com/agnivo988/Repo-lyzer" target="_blank">
            GitHub
          </Link>
          <button
            onClick={openTerminal}
            className="ml-4 px-4 py-2 bg-emerald-400 text-black rounded cursor-pointer"
          >
            Open Terminal
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-6xl font-bold mb-6">
          Analyze Code.\nCompare Repos.
        </h2>
        <p className="max-w-2xl text-slate-400 mb-10">
          Repo-lyzer is a CLI-first tool to deeply analyze and compare GitHub
          repositories with speed and precision.
        </p>
      </section>

      {/* Features */}
      <section
        id="features"
        className="relative z-10 max-w-6xl mx-auto px-6 pb-32"
      >
        <h3 className="text-4xl font-semibold mb-16 text-center">
          Built for Developers
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl bg-black/60 border border-white/10 backdrop-blur p-6 hover:scale-105 transition"
            >
              <pre className="text-emerald-400 text-sm mb-4 whitespace-pre-wrap">
                {f.art}
              </pre>
              <h4 className="text-xl font-semibold mb-2">{f.title}</h4>
              <p className="text-slate-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live Stats */}
      <section className="relative z-10 border-t border-white/10 py-24">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 text-center gap-10">
          <div>
            <p className="text-4xl font-bold text-emerald-400">1.2s</p>
            <p className="text-slate-400">Avg Analysis Time</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-emerald-400">10k+</p>
            <p className="text-slate-400">Files Analyzed</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-emerald-400">100%</p>
            <p className="text-slate-400">CLI Focused</p>
          </div>
        </div>
      </section>

      {/*Installation*/}
      <section id="install" className="relative z-10 px-6 py-32">
        <h2 className="text-4xl font-bold text-center mb-6">Installation</h2>
        <p className="text-slate-400 text-center max-w-2xl mx-auto mb-16">
          Get started with Repo-lyzer in minutes using Go.
        </p>

        <InstallTerminal />
      </section>

      {/*Downloads*/}
      <>
        <Downloads />
      </>
    </main>
  );
}
