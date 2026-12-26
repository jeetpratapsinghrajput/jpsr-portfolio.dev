"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ContributionDay, GitHubActivityData } from "@/lib/github";
import { SpotlightCard } from "@/components/motion-primitives";
import { GitHubIcon } from "@/components/icons";

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "var(--heat-0)",
  1: "var(--heat-1)",
  2: "var(--heat-2)",
  3: "var(--heat-3)",
  4: "var(--heat-4)",
};

function groupIntoWeeks(days: ContributionDay[]): ContributionDay[][] {
  if (days.length === 0) return [];
  const weeks: ContributionDay[][] = [];
  let current: ContributionDay[] = [];

  const firstDayOfWeek = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  for (let i = 0; i < firstDayOfWeek; i++) {
    current.push({ date: "", count: -1, level: 0 });
  }

  for (const day of days) {
    current.push(day);
    if (current.length === 7) {
      weeks.push(current);
      current = [];
    }
  }
  if (current.length > 0) {
    weeks.push(current);
  }
  return weeks;
}

export function GitHubHeatmap({
  data,
  profileUrl,
}: {
  data: GitHubActivityData;
  profileUrl: string;
}) {
  const [hovered, setHovered] = React.useState<ContributionDay | null>(null);
  const weeks = React.useMemo(
    () => groupIntoWeeks(data.contributions),
    [data.contributions]
  );

  const activeDays = React.useMemo(
    () => data.contributions.filter((d) => d.count > 0).length,
    [data.contributions]
  );

  const maxDay = React.useMemo(
    () => data.contributions.reduce((max, d) => (d.count > max ? d.count : max), 0),
    [data.contributions]
  );

  return (
    <SpotlightCard className="p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)]">
            <GitHubIcon className="size-4" />
          </span>
          <div>
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--fg)] hover:underline underline-offset-4"
            >
              @{data.username}
              <ArrowUpRight className="size-3 text-[var(--fg-subtle)] transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
            <p className="font-mono text-[11px] text-[var(--fg-subtle)]">
              {data.isFallback
                ? "Contribution feed unavailable offline"
                : `${data.total.toLocaleString()} contributions in the last year`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] text-[var(--fg-subtle)] sm:gap-4">
          {!data.isFallback && (
            <>
              <span>
                <strong className="font-medium text-[var(--fg)] tabular-nums">
                  {activeDays}
                </strong>{" "}
                active
              </span>
              <span>
                peak{" "}
                <strong className="font-medium text-[var(--fg)] tabular-nums">
                  {maxDay}
                </strong>
                /day
              </span>
            </>
          )}
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="relative mt-5">
        <div className="overflow-x-auto overscroll-x-contain pb-2 sm:pb-1">
          <div
            className="grid w-full min-w-[540px] gap-[2px] sm:gap-[2.5px]"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
            }}
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[2px] sm:gap-[2.5px]">
                {week.map((day, dIdx) => {
                  if (day.count < 0) {
                    return (
                      <span
                        key={`pad-${wIdx}-${dIdx}`}
                        className="aspect-square w-full rounded-[2px] opacity-0"
                      />
                    );
                  }
                  return (
                    <motion.button
                      key={day.date}
                      type="button"
                      aria-label={`${day.count} contributions on ${day.date}`}
                      onMouseEnter={() => setHovered(day)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(day)}
                      onBlur={() => setHovered(null)}
                      whileHover={{ scale: 1.35, zIndex: 10 }}
                      transition={{ type: "spring", stiffness: 500, damping: 24 }}
                      style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                      className="relative aspect-square w-full rounded-[2px] border border-[var(--border)]/40 focus:outline-none focus:ring-1 focus:ring-[var(--fg)]"
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        {/* Subtle scroll-affordance fade on narrow mobile screens */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 bottom-2 w-8 bg-gradient-to-l from-[var(--bg-elevated)] to-transparent sm:hidden"
        />
      </div>

      {/* Footer readout + legend */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[var(--fg-subtle)] sm:mt-4">
        <span className="min-h-[1rem] tabular-nums">
          {hovered ? (
            <>
              <span className="text-[var(--fg)] font-medium">
                {hovered.count}
              </span>{" "}
              {hovered.count === 1 ? "contribution" : "contributions"} on{" "}
              <span className="text-[var(--fg)]">{hovered.date}</span>
            </>
          ) : (
            <>
              <span className="hidden sm:inline">
                Hover any cell to inspect daily activity
              </span>
              <span className="sm:hidden">
                Scroll &amp; tap any cell to inspect
              </span>
            </>
          )}
        </span>

        <div className="flex items-center gap-1.5">
          <span>less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              style={{ backgroundColor: LEVEL_COLORS[lvl] }}
              className="size-[9px] rounded-[2px] border border-[var(--border)]/40"
            />
          ))}
          <span>more</span>
        </div>
      </div>
    </SpotlightCard>
  );
}
