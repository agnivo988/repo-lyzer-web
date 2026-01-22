"use client";

import { useState, useRef, useEffect } from "react";
import { commands } from "@/data/commands";

const cursors = ["▮", "⚡", "🧪", "▊"];
const keySound = typeof Audio !== "undefined" ? new Audio("/key.mp3") : null;

export default function Terminal() {
  const [history, setHistory] = useState<string[]>([
    "Repo-lyzer v1.0",
    "Type 'help' to get started",
    "",
  ]);
  const [animatedLine, setAnimatedLine] = useState<string>("");
  const [input, setInput] = useState("");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [cursor, setCursor] = useState(cursors[0]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [caretLeft, setCaretLeft] = useState(0);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const velocity = useRef({ x: 0, y: 0 });

  /* Focus input when not executing */
  useEffect(() => {
    if (!isExecuting) inputRef.current?.focus();
  }, [isExecuting]);

  /* Scroll to bottom on history change */
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, animatedLine]);

  /* Cursor emoji animation */
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % cursors.length;
      setCursor(cursors[i]);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  /* Measure caret for emoji cursor */
  useEffect(() => {
    if (measureRef.current) setCaretLeft(measureRef.current.offsetWidth);
  }, [input]);

  /* 3D inertia physics */
  useEffect(() => {
    let raf: number;
    const animate = () => {
      velocity.current.x *= 0.88;
      velocity.current.y *= 0.88;
      setRotate((r) => ({
        x: r.x + velocity.current.x,
        y: r.y + velocity.current.y,
      }));
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (document.activeElement === inputRef.current) return; // stop tilt while typing
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const max = 6;
    velocity.current = {
      x: Math.max(-max, Math.min(max, -y * 0.6)),
      y: Math.max(-max, Math.min(max, x * 0.6)),
    };
  };

  const handleCommand = async () => {
    if (isExecuting) return;
    const cmd = input.trim();
    if (!cmd) return;

    setIsExecuting(true);
    setGlow(1);
    setTimeout(() => setGlow(0), 400);

    setHistory((h) => [...h, `user@repo-lyzer:~$ ${cmd}`]);
    setInput("");
    setAnimatedLine("");

    // Special commands
    if (cmd === "clear") {
      setHistory([]);
      setIsExecuting(false);
      return;
    }
    if (cmd === "theme") {
      const next = theme === "dark" ? "light" : "dark";
      setTheme(next);
      setHistory((h) => [...h, `Theme switched to ${next}`]);
      setIsExecuting(false);
      return;
    }
    if (cmd === "fullscreen") {
      setFullscreen((f) => !f);
      setIsExecuting(false);
      return;
    }

    // Get command output
    let output = commands[cmd as keyof typeof commands];
    if (!output) output = `Command not found: ${cmd}`;

    // ✅ normalize output to string
    const outputText = Array.isArray(output) ? output.join("\n") : output;

    // Typing animation
    for (let i = 0; i < outputText.length; i++) {
      setAnimatedLine(outputText.slice(0, i + 1));
      await new Promise((r) => setTimeout(r, 10));
    }

    // Commit animated line to history
    setHistory((h) => [...h, outputText]);
    setAnimatedLine("");
    setIsExecuting(false);
  };

  return (
    <div className={`w-full ${fullscreen ? "fixed inset-0 z-50" : ""}`}>
      <div
        className="w-full flex justify-center"
        style={{ perspective: "1400px" }}
      >
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => (velocity.current = { x: 0, y: 0 })}
          className={`
            relative w-full max-w-6xl h-[80vh]
            rounded-3xl overflow-hidden
            transform-gpu transition-shadow duration-300
            ${
              theme === "dark"
                ? "bg-gradient-to-br from-slate-900 via-black to-slate-950 text-emerald-400"
                : "bg-gradient-to-br from-white to-slate-200 text-slate-900"
            }
          `}
          style={{
            transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) translateZ(30px)`,
            boxShadow: `0 40px 120px rgba(16,185,129,${0.2 + glow * 0.4})`,
          }}
        >
          {/* Gloss & overlay */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.15),transparent_60%)] mix-blend-overlay" />

          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-black/50 border-b border-white/10">
            <span className="w-3 h-3 bg-red-500 rounded-full" />
            <span className="w-3 h-3 bg-yellow-500 rounded-full" />
            <span className="w-3 h-3 bg-green-500 rounded-full" />
            <span className="ml-4 text-xs opacity-70 flex-1">
              agniva@repo-lyzer — terminal
            </span>
            <button
              onClick={() => setFullscreen((f) => !f)}
              className="text-xs opacity-60 hover:opacity-100"
            >
              ⛶
            </button>
          </div>

          {/* Body */}
          <div className="p-4 font-mono text-sm h-full overflow-y-auto pb-24">
            {history.map((line, i) => (
              <div key={i} className="whitespace-pre-wrap">
                {line}
              </div>
            ))}
            {animatedLine && (
              <div className="whitespace-pre-wrap">{animatedLine}</div>
            )}

            {/* Prompt */}
            <div className="relative mt-2 flex items-center">
              <span className="mr-2">agniva@repo-lyzer:~$</span>

              <span
                ref={measureRef}
                className="absolute left-[14.5ch] invisible whitespace-pre"
              >
                {input || " "}
              </span>

              <input
                disabled={isExecuting}
                ref={inputRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (keySound) {
                    keySound.currentTime = 0;
                    keySound.play().catch(() => {});
                  }
                }}
                onKeyDown={(e) => e.key === "Enter" && handleCommand()}
                className="bg-transparent outline-none flex-1 caret-transparent"
                autoFocus
              />

              <span
                className="absolute animate-pulse"
                style={{ left: `calc(14.5ch + ${caretLeft}px)` }}
              >
                {cursor}
              </span>
            </div>

            <div ref={endRef} />
          </div>
        </div>
      </div>
    </div>
  );
}
