"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { playTick } from "@/lib/sound";
import { ScrambleText } from "@/components/motion-primitives";

export function Navbar({
  onOpenCommandPalette,
}: {
  onOpenCommandPalette: () => void;
}) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [activeSection, setActiveSection] = React.useState<string>("");
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const navItems = siteConfig.nav.filter((item) => siteConfig.showProjects || item.label !== "Projects");
  const displayedActive = pathname?.startsWith("/blog") ? "Blog" : pathname?.startsWith("/projects") ? "Projects" : activeSection;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (pathname !== "/") return;

    const ids = ["about", "experience", ...(siteConfig.showProjects ? ["projects"] : []), "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          const id = visible[0].target.id;
          const match = siteConfig.nav.find((n) => n.href.endsWith(`#${id}`));
          if (match) setActiveSection(match.label);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  function toggleTheme() {
    playTick(resolvedTheme === "dark" ? 680 : 480, 0.02);
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  const navRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-4 sm:pt-4"
    >
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex h-12 max-w-[760px] items-center justify-between rounded-full border border-[var(--border)] bg-[var(--pill-bg)] px-2 sm:px-2.5 backdrop-blur-xl transition-shadow duration-300 ${
          scrolled
            ? "shadow-[0_10px_30px_-14px_rgba(0,0,0,0.45)] border-[var(--border-strong)]/80"
            : "shadow-none"
        }`}
      >
        {/* Brand */}
        <Link
          href="/"
          onClick={() => playTick(520, 0.015)}
          className="group flex items-center gap-2 rounded-full pl-0.5 pr-2.5 py-1 transition-colors hover:bg-[var(--bg-subtle)]/70"
        >
          <span className="relative size-7 overflow-hidden rounded-full border border-[var(--border)] bg-black">
            <Image
              src={siteConfig.avatar}
              alt={siteConfig.name}
              fill
              sizes="28px"
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />
          </span>
          <span className="font-mono text-xs font-semibold tracking-tight text-[var(--fg)]">
            <ScrambleText text={siteConfig.shortName} />
          </span>
        </Link>

        {/* Center Nav Links */}
        <div className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => {
            const isActive = displayedActive === item.label;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => {
                  setActiveSection(item.label);
                  playTick(540, 0.012);
                }}
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-[var(--fg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-1">
          <button
            type="button"
            onClick={() => {
              playTick(600, 0.018);
              onOpenCommandPalette();
            }}
            aria-label="Open command palette"
            className="inline-flex size-9 items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/70 text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] sm:h-8 sm:w-auto sm:px-2.5 cursor-pointer"
          >
            <Search className="size-3.5" />
            <span className="hidden font-mono text-[10px] tracking-tight md:inline">
              ⌘K
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="relative inline-flex size-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/70 text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] sm:size-8 cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mounted && resolvedTheme === "light" ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -60, scale: 0.6, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 60, scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Sun className="size-3.5" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 60, scale: 0.6, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -60, scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Moon className="size-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/70 text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="size-3.5" />
            ) : (
              <Menu className="size-3.5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Pill */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-2 max-w-[760px] rounded-2xl border border-[var(--border)] bg-[var(--pill-bg)] p-2 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-0.5">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setMobileOpen(false);
                    setActiveSection(item.label);
                  }}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
                >
                  {item.label}
                </Link>
              ))}
              {siteConfig.showProjects && (
                <Link
                  href="/projects"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
                >
                  Project Archive
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
