"use client";

import * as React from "react";
import { Navbar } from "@/components/navbar";
import { CommandPalette } from "@/components/command-palette";
import { Footer } from "@/components/footer";
import { CrosshairBeamBg } from "@/components/crosshair-beam-bg";
import { ScrollProgressBar } from "@/components/motion-primitives";
import { playTick } from "@/lib/sound";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [bgEnabled, setBgEnabled] = React.useState(true);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        playTick(600, 0.018);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)]">
      <CrosshairBeamBg enabled={bgEnabled} />
      <ScrollProgressBar />
      <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />

      {/* Centered content column with subtle architectural guide rails */}
      <div className="relative z-10 mx-auto flex w-full max-w-[820px] flex-1 flex-col px-5 sm:border-x sm:border-[var(--border)]/65 sm:px-8">
        <main className="flex-1 pt-8 pb-4 sm:pt-12">{children}</main>
        <Footer />
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        bgEnabled={bgEnabled}
        onToggleBg={() => setBgEnabled((prev) => !prev)}
      />
    </div>
  );
}
