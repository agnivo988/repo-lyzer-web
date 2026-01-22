"use client";

import React from "react";
import { FaLinux, FaWindows, FaApple, FaFileArchive } from "react-icons/fa";

type DownloadLink = {
  os: string;
  icon: React.ReactNode;
  link: string;
  command?: string;
  forceDownload?: boolean;
};

export default function Downloads() {
  const downloads: DownloadLink[] = [
    {
      os: "Linux",
      icon: <FaLinux />,
      link: "https://github.com/agnivo988/Repo-lyzer/archive/refs/tags/v1.0.6.tar.gz",
      command:
        "go install github.com/agnivo988/Repo-lyzer@latest     AND THEN --->     chmod +x repo-lyzer && ./repo-lyzer ",
      forceDownload: true,
    },
    {
      os: "Windows",
      icon: <FaWindows />,
      link: "/downloads/repo-lyzer-windows.zip",
      command: "repo-lyzer.exe",
      forceDownload: true,
    },
    {
      os: "macOS",
      icon: <FaApple />,
      link: "/downloads/repo-lyzer-mac.zip",
      command: "chmod +x repo-lyzer && ./repo-lyzer",
      forceDownload: true,
    },
    {
      os: "Source Code",
      icon: <FaFileArchive />,
      link: "https://github.com/agnivo988/Repo-lyzer/archive/refs/tags/v1.0.6.zip",
      command: "go install github.com/agnivo988/Repo-lyzer@latest",
      forceDownload: false, // GitHub ZIP
    },
  ];

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <section className="my-16 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-10">
        Downloads & Installation
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {downloads.map((d) => (
          <a
            key={d.os}
            href={d.link}
            {...(d.forceDownload ? { download: "" } : {})}
            className="
              group relative
              flex flex-col items-center justify-center
              p-6 rounded-2xl
              bg-linear-to-br from-slate-800 to-slate-900
              text-white shadow-lg
              hover:scale-105 hover:shadow-2xl
              transition-all duration-300
            "
          >
            {/* Icon */}
            <div className="text-5xl mb-4 pointer-events-none">{d.icon}</div>

            {/* OS name */}
            <span className="text-lg font-semibold mb-3">{d.os}</span>

            {/* Install command */}
            {d.command && (
              <div
                onClick={(e) => {
                  e.preventDefault();
                  copy(d.command!);
                }}
                className="
                  w-full text-xs font-mono
                  bg-black/40 border border-white/10
                  rounded-md px-3 py-2
                  text-emerald-400 text-center
                  cursor-pointer
                  hover:bg-black/60
                  transition
                "
                title="Click to copy"
              >
                {d.command}
              </div>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}
