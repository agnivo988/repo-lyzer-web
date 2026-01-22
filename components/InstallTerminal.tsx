"use client";

import { useEffect, useState } from "react";

const steps = [
  {
    command: "Download and install Go",
    output: ["$ go version", "go version go1.22.0 linux/amd64"],
  },
  {
    command: "Install Repo-lyzer",
    output: [
      "$ go install github.com/agnivo988/Repo-lyzer@latest",
      "Downloading Repo-lyzer...",
      "Building binary...",
    ],
  },
  {
    command: "Verify installation",
    output: [
      "$ repo-lyzer --version",
      "Repo-lyzer v1.0.0",
      "✔ Installation successful",
    ],
  },
];

export default function InstallTerminal() {
  const [lineIndex, setLineIndex] = useState(0);
  const [visibleLines, setVisibleLines] = useState<string[]>([]);

  useEffect(() => {
    const allLines = steps.flatMap((step) => [
      `# ${step.command}`,
      ...step.output,
      "",
    ]);

    if (lineIndex < allLines.length) {
      const timeout = setTimeout(() => {
        setVisibleLines((prev) => [...prev, allLines[lineIndex]]);
        setLineIndex((i) => i + 1);
      }, 600);

      return () => clearTimeout(timeout);
    }
  }, [lineIndex]);

  return (
    <div className="relative max-w-4xl mx-auto mt-32 rounded-2xl bg-black border border-white/10 shadow-xl overflow-hidden">
      {/* Terminal Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-zinc-900 border-b border-white/10">
        <span className="w-3 h-3 bg-red-500 rounded-full" />
        <span className="w-3 h-3 bg-yellow-500 rounded-full" />
        <span className="w-3 h-3 bg-green-500 rounded-full" />
        <p className="ml-4 text-sm text-slate-400">Terminal — Installation</p>
      </div>

      {/* Terminal Body */}
      <div className="p-6 font-mono text-sm text-emerald-400 space-y-1">
        {visibleLines.map((line, i) => (
          <p
            key={i}
            className={
              line.startsWith("#")
                ? "text-slate-400"
                : line.includes("✔")
                  ? "text-emerald-300 font-semibold"
                  : ""
            }
          >
            {line}
          </p>
        ))}

        {/* Cursor */}
        <span className="inline-block w-2 h-4 bg-emerald-400 animate-pulse align-middle ml-1" />
      </div>
    </div>
  );
}
