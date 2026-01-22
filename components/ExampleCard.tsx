"use client";

import { useRef, useState } from "react";

type ExampleCardProps = {
  title: string;
  description: string;
  image: string;
  tags?: string[];
};

export default function ExampleCard({
  title,
  description,
  image,
  tags = [],
}: ExampleCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({});
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const handleMove = (e: React.MouseEvent) => {
    const rect = cardRef.current!.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = (y / rect.height - 0.5) * -14;
    const rotateY = (x / rect.width - 0.5) * 14;

    setGlow({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });

    setStyle({
      transform: `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.04)
      `,
    });
  };

  const reset = () => {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)",
    });
    setGlow({ x: 50, y: 50 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={style}
      className="relative rounded-2xl border border-white/10 bg-black/50 backdrop-blur transition-transform duration-300 ease-out will-change-transform"
    >
      {/* Glossy light */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background: `radial-gradient(
            400px circle at ${glow.x}% ${glow.y}%,
            rgba(255,255,255,0.15),
            transparent 40%
          )`,
        }}
      />

      {/* Image */}
      <div className="overflow-hidden rounded-t-2xl">
        <img src={image} alt={title} className="h-56 w-full object-cover" />
      </div>

      {/* Content */}
      <div className="p-6 relative z-10">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-slate-400 text-sm mb-4">{description}</p>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-1 rounded bg-emerald-400/10 text-emerald-300 border border-emerald-400/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
