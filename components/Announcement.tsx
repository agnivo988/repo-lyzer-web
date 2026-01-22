"use client";

import React from "react";

type Release = {
  version: string;
  date: string;
  link: string;
  notes?: string;
};

export default function Announcements() {
  const releases: Release[] = [
    {
      version: "v1.0.4",
      date: "03/01/2026",
      link: "https://github.com/agnivo988/Repo-lyzer/releases/tag/v1.0.4",
      notes: "Initial release with CLI analyzer features.",
    },
    {
      version: "v1.0.5",
      date: "11/01/2026",
      link: "https://github.com/agnivo988/Repo-lyzer/releases/tag/v1.0.5",
      notes: "Added 3D terminal UI and dark/light theme toggle.",
    },
    {
      version: "v1.0.6 has been released (latest)🎉",
      date: "21/01/2026",
      link: "https://github.com/agnivo988/Repo-lyzer/releases/tag/v1.0.6",
      notes: "Introduced downloads page and announcements page.",
    },
  ];

  return (
    <section className="my-16 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">
        Latest Announcements
      </h2>
      <div className="flex flex-col gap-4">
        {releases.map((r) => (
          <a
            key={r.version}
            href={r.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-6 border border-slate-700 rounded-lg hover:bg-slate-800 hover:shadow-lg transition-all duration-200"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold text-lg">{r.version}</span>
              <span className="text-sm text-slate-400">{r.date}</span>
            </div>
            <p className="text-slate-200">{r.notes}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
