"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Search } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ProjectCard } from "@/components/project-card";
import { EASE_OUT_EXPO } from "@/components/motion-primitives";
import { playTick } from "@/lib/sound";

export function ProjectsArchiveClient() {
  const [query, setQuery] = React.useState("");
  const [activeTech, setActiveTech] = React.useState<string>("All");

  const techOptions = React.useMemo(() => {
    const set = new Set<string>();
    siteConfig.projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return siteConfig.projects.filter((project) => {
      const matchesTech =
        activeTech === "All" || project.tech.includes(activeTech);
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q));
      return matchesTech && matchesQuery;
    });
  }, [activeTech, query]);

  return (
    <div className="space-y-8 pt-2">
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
        >
          <ArrowLeft className="size-3.5" />
          Back home
        </Link>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
              Archive
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--fg)]">
              All Projects<span className="text-[var(--fg-subtle)]">.</span>
            </h1>
          </div>
          <p className="font-mono text-xs text-[var(--fg-subtle)]">
            {filtered.length} of {siteConfig.projects.length} slots
          </p>
        </div>

        <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--fg-muted)]">
          Placeholder project catalog ready to be populated from{" "}
          <code className="rounded border border-[var(--border)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--fg)]">
            src/data/site.ts
          </code>
          . Search or filter by stack to preview the archive workflow.
        </p>
      </div>

      {/* Controls */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[var(--fg-subtle)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or stack..."
            className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] pl-10 pr-4 text-base text-[var(--fg)] placeholder:text-[var(--fg-subtle)] transition-colors focus:border-[var(--border-strong)] focus:outline-none sm:h-10 sm:text-sm"
          />
        </div>

        <div className="no-scrollbar -mx-1 flex flex-nowrap gap-1.5 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {techOptions.map((tech) => {
            const isActive = activeTech === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => {
                  playTick(500, 0.012);
                  setActiveTech(tech);
                }}
                className={`relative shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors sm:py-1 cursor-pointer ${
                  isActive
                    ? "border-transparent text-[var(--accent-cta-fg)]"
                    : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="archive-tech-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent-cta-bg)]"
                  />
                )}
                <span className="relative z-10">{tech}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] py-16 text-center font-mono text-xs text-[var(--fg-subtle)]">
          No projects match your current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.36,
                delay: idx * 0.04,
                ease: EASE_OUT_EXPO,
              }}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
