import ExampleCard from "@/components/ExampleCard";

const examples = [
  {
    title: "Vercel vs Bun.js",
    description:
      "Compare structure, file complexity, and build patterns between a Next.js app and a pure React CLI.",
    image:
      "https://res.cloudinary.com/dhyii4oiw/image/upload/v1767324829/Screenshot_2026-01-02_090335_acms5i.png", // replace later
    tags: ["Comparison", "Frontend"],
  },
  {
    title: "Monorepo Analysis",
    description:
      "Analyze a large monorepo and visualize language distribution and dependency depth.",
    image:
      "https://res.cloudinary.com/dhyii4oiw/image/upload/v1769064197/Screenshot_2026-01-22_120939_i03cny.png",
    tags: ["Monorepo", "Scalability"],
  },
  {
    title: "Backend Architecture Diff",
    description:
      "Detect architectural differences between two Express-based backends.",
    image:
      "https://res.cloudinary.com/dhyii4oiw/image/upload/v1769064197/Screenshot_2026-01-22_121001_cgyp8g.png",
    tags: ["Backend", "Express"],
  },
];

export default function ExamplesPage() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />

      {/* Content */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <h1 className="text-5xl font-bold mb-6">Examples</h1>
        <p className="text-slate-400 max-w-2xl mb-16">
          Real-world use cases showing how Repo-lyzer analyzes and compares
          repositories across different architectures and scales.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {examples.map((ex, i) => (
            <div
              key={ex.title}
              style={{ animationDelay: `${i * 120}ms` }}
              className="animate-fade-in-up"
            >
              <ExampleCard {...ex} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
