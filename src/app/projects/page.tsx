"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [activeTech, setActiveTech] = useState<string | null>(null);

  const allTech = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return projects.filter((p) => {
      const matchesText =
        q.length === 0 ||
        p.title.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.longDesc.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q));

      const matchesTech = !activeTech || p.tech.includes(activeTech);

      return matchesText && matchesTech;
    });
  }, [query, activeTech]);

  return (
    <main className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Projects</h1>
        <p className="text-slate-700 dark:text-slate-300">
          Search and filter to quickly find relevant work.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects (title, tech, description)…"
          className="w-full sm:w-96 rounded-xl border px-4 py-2 bg-white dark:bg-slate-950"
        />

        <button
          onClick={() => {
            setQuery("");
            setActiveTech(null);
          }}
          className="rounded-xl border px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-900"
        >
          Clear
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTech(null)}
          className={`rounded-full px-3 py-1 text-sm border ${
            activeTech === null
              ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
              : "hover:bg-slate-50 dark:hover:bg-slate-900"
          }`}
        >
          All
        </button>

        {allTech.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTech((prev) => (prev === t ? null : t))}
            className={`rounded-full px-3 py-1 text-sm border ${
              activeTech === t
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : "hover:bg-slate-50 dark:hover:bg-slate-900"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-400">
        Showing <span className="font-semibold">{filtered.length}</span> of{" "}
        <span className="font-semibold">{projects.length}</span>
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </main>
  );
}
