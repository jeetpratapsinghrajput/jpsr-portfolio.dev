"use client";

import * as React from "react";
import type { ProjectItem } from "@/data/site";

export function ProjectBlueprint({
  variant,
  label,
}: {
  variant: ProjectItem["blueprintVariant"];
  label: string;
}) {
  return (
    <div className="blueprint-grid relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
      {/* Corner CAD ticks */}
      <span
        aria-hidden="true"
        className="absolute top-2.5 left-2.5 font-mono text-[10px] leading-none text-[var(--fg-subtle)]/70"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="absolute top-2.5 right-2.5 font-mono text-[10px] leading-none text-[var(--fg-subtle)]/70"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-2.5 left-2.5 font-mono text-[10px] leading-none text-[var(--fg-subtle)]/70"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-2.5 right-2.5 font-mono text-[10px] leading-none text-[var(--fg-subtle)]/70"
      >
        +
      </span>

      {/* Top-left schematic label */}
      <span className="absolute top-2.5 left-6 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
        SLOT · {variant.toUpperCase()}
      </span>

      {/* Artwork */}
      <div className="relative flex w-full max-w-[260px] items-center justify-center px-6 transition-transform duration-500 ease-out group-hover:scale-[1.04]">
        {variant === "inference" && (
          <svg
            viewBox="0 0 240 100"
            className="w-full text-[var(--fg-muted)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
          >
            <rect x="12" y="34" width="52" height="32" rx="6" className="opacity-70" />
            <rect x="94" y="18" width="52" height="64" rx="6" className="text-[var(--fg)]" />
            <rect x="176" y="34" width="52" height="32" rx="6" className="opacity-70" />
            <path d="M64 50h30M146 50h30" strokeDasharray="3 3" />
            <circle cx="108" cy="36" r="3" />
            <circle cx="132" cy="36" r="3" />
            <circle cx="108" cy="50" r="3" />
            <circle cx="132" cy="50" r="3" />
            <circle cx="108" cy="64" r="3" />
            <circle cx="132" cy="64" r="3" />
            <path d="M111 36l18 14M111 50l18-14M111 50l18 14M111 64l18-14" className="opacity-45" />
          </svg>
        )}

        {variant === "physics" && (
          <svg
            viewBox="0 0 240 100"
            className="w-full text-[var(--fg-muted)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
          >
            <path d="M20 82h200M24 18v68" className="opacity-40" />
            <path
              d="M28 24 C 58 26, 74 66, 114 68 C 148 70, 174 77, 214 78"
              className="text-[var(--fg)]"
              strokeWidth="1.5"
            />
            <path
              d="M28 24 C 60 36, 90 52, 130 62 C 165 70, 190 73, 214 75"
              strokeDasharray="4 4"
              className="opacity-55"
            />
            <circle cx="76" cy="54" r="3.5" className="fill-[var(--bg)] text-[var(--fg)]" />
            <circle cx="136" cy="69" r="3.5" className="fill-[var(--bg)] text-[var(--fg)]" />
            <line x1="76" y1="54" x2="76" y2="82" strokeDasharray="2 3" className="opacity-45" />
          </svg>
        )}

        {variant === "retrieval" && (
          <svg
            viewBox="0 0 240 100"
            className="w-full text-[var(--fg-muted)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
          >
            <rect x="20" y="18" width="124" height="16" rx="4" className="opacity-45" />
            <rect x="20" y="42" width="160" height="16" rx="4" className="text-[var(--fg)]" />
            <rect x="20" y="66" width="102" height="16" rx="4" className="opacity-45" />
            <line x1="30" y1="26" x2="88" y2="26" />
            <line x1="30" y1="50" x2="140" y2="50" className="text-[var(--fg)]" />
            <line x1="30" y1="74" x2="76" y2="74" />
            <circle cx="198" cy="50" r="14" className="text-[var(--fg)]" />
            <line x1="208" y1="60" x2="219" y2="71" className="text-[var(--fg)]" strokeWidth="1.6" />
          </svg>
        )}

        {variant === "robotics" && (
          <svg
            viewBox="0 0 240 100"
            className="w-full text-[var(--fg-muted)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
          >
            <path d="M56 82h64" strokeWidth="1.6" className="opacity-70" />
            <path d="M76 82v-10h24v10" />
            <line x1="88" y1="72" x2="128" y2="34" strokeWidth="1.6" className="text-[var(--fg)]" />
            <line x1="128" y1="34" x2="176" y2="48" strokeWidth="1.6" className="text-[var(--fg)]" />
            <circle cx="88" cy="72" r="5" className="fill-[var(--bg)] text-[var(--fg)]" />
            <circle cx="128" cy="34" r="5" className="fill-[var(--bg)] text-[var(--fg)]" />
            <circle cx="176" cy="48" r="4" className="fill-[var(--bg)] text-[var(--fg)]" />
            <path d="M180 42l8 4-8 4M180 54l8-4" className="opacity-65" />
            <circle cx="128" cy="34" r="18" strokeDasharray="2 3" className="opacity-35" />
          </svg>
        )}

        {variant === "terminal" && (
          <div className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 p-3 font-mono text-[10px] text-[var(--fg-muted)]">
            <div className="mb-2 flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-[var(--fg-subtle)]/50" />
              <span className="size-1.5 rounded-full bg-[var(--fg-subtle)]/50" />
              <span className="size-1.5 rounded-full bg-[var(--fg-subtle)]/50" />
            </div>
            <div className="space-y-1">
              <p>
                <span className="text-[var(--fg)]">$</span> nvim site.ts
              </p>
              <p className="text-[var(--fg-subtle)]">
                {"// waiting for next build..."}
              </p>
            </div>
          </div>
        )}

        {variant === "grid" && (
          <div className="grid w-full grid-cols-3 gap-2">
            <div className="col-span-2 h-9 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80" />
            <div className="h-9 rounded-md border border-dashed border-[var(--border-strong)]" />
            <div className="h-9 rounded-md border border-dashed border-[var(--border-strong)]" />
            <div className="col-span-2 h-9 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80" />
          </div>
        )}
      </div>

      {/* Bottom-right subtle caption */}
      <span className="absolute right-6 bottom-2.5 font-mono text-[9px] text-[var(--fg-subtle)]/80">
        {label}
      </span>
    </div>
  );
}
