"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Code2 } from "lucide-react";
import type { ProjectItem } from "@/data/site";
import { SpotlightCard, EASE_OUT_EXPO } from "@/components/motion-primitives";
import { ProjectBlueprint } from "@/components/project-blueprint";
import { playTick } from "@/lib/sound";

function StatusBadge({ status }: { status: ProjectItem["status"] }) {
  const styles =
    status === "COMPLETED"
      ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
      : status === "IN PROGRESS"
        ? "border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400"
        : "border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-subtle)]";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider ${styles}`}
    >
      {status === "IN PROGRESS" && (
        <span className="size-1 rounded-full bg-amber-500 animate-pulse" />
      )}
      {status}
    </span>
  );
}

export function ProjectCard({ project }: { project: ProjectItem }) {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <SpotlightCard as="article" className="flex flex-col h-full">
      <div className="flex h-full flex-col">
        <ProjectBlueprint
          variant={project.blueprintVariant}
          label={project.isPlaceholder ? "preview pending" : project.year}
        />

        <div className="flex flex-1 flex-col p-5">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[15px] font-semibold tracking-tight text-[var(--fg)]">
                {project.title}
              </h3>
              <StatusBadge status={project.status} />
            </div>
            <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--fg-subtle)]">
              {project.year}
            </span>
          </div>

          {/* Description */}
          <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--fg-muted)]">
            {project.description}
          </p>

          {/* Tech Chips */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-muted)] transition-colors group-hover:border-[var(--border-strong)]/70"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Expandable Details */}
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                key="details"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                className="overflow-hidden"
              >
                <div className="mt-4 border-t border-dashed border-[var(--border)] pt-3.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                  <p>{project.details}</p>
                  <p className="mt-2 font-mono text-[11px] italic text-[var(--fg-subtle)]">
                    &ldquo;{project.tagline}&rdquo;
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Action Row */}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-5">
            <div className="flex items-center gap-3 font-mono text-[11px]">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                >
                  live <ArrowUpRight className="size-3" />
                </a>
              ) : null}
              {project.sourceUrl ? (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                >
                  <Code2 className="size-3" /> source
                </a>
              ) : (
                <span className="text-[var(--fg-subtle)]">
                  editable in site.ts
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                playTick(expanded ? 460 : 580, 0.015);
                setExpanded((prev) => !prev);
              }}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)] cursor-pointer"
            >
              <span>{expanded ? "Hide details" : "View details"}</span>
              <motion.span
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="inline-flex"
              >
                <ChevronDown className="size-3.5" />
              </motion.span>
            </button>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
