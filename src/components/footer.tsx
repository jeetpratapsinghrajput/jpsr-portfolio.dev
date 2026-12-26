"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/site";
import { playTick } from "@/lib/sound";

function getRelativeOffset(tz: string): string {
  try {
    const now = new Date();
    const localOffsetMin = -now.getTimezoneOffset();
    const tzDate = new Date(now.toLocaleString("en-US", { timeZone: tz }));
    const utcDate = new Date(now.toLocaleString("en-US", { timeZone: "UTC" }));
    const targetOffsetMin = Math.round(
      (tzDate.getTime() - utcDate.getTime()) / 60000
    );
    const diffMin = targetOffsetMin - localOffsetMin;
    if (Math.abs(diffMin) < 1) return "same time as you";
    const sign = diffMin > 0 ? "+" : "-";
    const abs = Math.abs(diffMin);
    const hrs = Math.floor(abs / 60);
    const mins = abs % 60;
    const formatted = mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
    return `${sign}${formatted} ${diffMin > 0 ? "ahead" : "behind"}`;
  } catch {
    return "IST";
  }
}

export function Footer() {
  const [clock, setClock] = React.useState<string>("--:--:-- --");
  const [offsetLabel, setOffsetLabel] = React.useState<string>("");

  React.useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: siteConfig.timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    const tick = () => {
      setClock(formatter.format(new Date()).toUpperCase());
      setOffsetLabel(getRelativeOffset(siteConfig.timezone));
    };

    const initial = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(initial);
      clearInterval(id);
    };
  }, []);

  return (
    <footer className="mt-16 border-t border-[var(--border)] pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:mt-20">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="flex min-w-0 flex-col gap-1">
          <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
            © 2026 {siteConfig.name} ·{" "}
            <span className="font-mono text-[var(--fg-subtle)] whitespace-nowrap">
              {siteConfig.domain}
            </span>
          </p>
          <p className="font-mono text-[11px] text-[var(--fg-subtle)]">
            built on Linux · Next.js + Tailwind v4 + Framer Motion
          </p>
        </div>

        <div className="flex w-full items-center justify-between gap-2.5 md:w-auto md:justify-end md:shrink-0">
          <div
            className="flex min-w-0 items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-[11px] text-[var(--fg-muted)]"
            suppressHydrationWarning
          >
            <span className="relative flex size-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className="truncate">
              {siteConfig.location} ·{" "}
              <span className="tabular-nums text-[var(--fg)]">{clock}</span>
            </span>
            {offsetLabel && (
              <span className="hidden text-[var(--fg-subtle)] lg:inline">
                {`// ${offsetLabel}`}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              playTick(560, 0.015);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="Back to top"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--fg)] sm:size-8 cursor-pointer"
          >
            <ArrowUp className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
