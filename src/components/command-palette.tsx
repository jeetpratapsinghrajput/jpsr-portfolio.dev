"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Briefcase,
  BookOpen,
  Check,
  Code2,
  Copy,
  FolderGit2,
  Home,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";
import { playTick } from "@/lib/sound";

interface CommandItem {
  id: string;
  group: "Navigation" | "Actions" | "Socials";
  label: string;
  subtitle?: string;
  shortcut?: string;
  icon: React.ReactNode;
  keywords: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  bgEnabled = true,
  onToggleBg,
}: {
  open: boolean;
  onClose: () => void;
  bgEnabled?: boolean;
  onToggleBg?: () => void;
}) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = React.useState("");
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const items = React.useMemo<CommandItem[]>(
    () => [
      {
        id: "nav-home",
        group: "Navigation",
        label: "Home",
        subtitle: "Back to top",
        shortcut: "H",
        icon: <Home className="size-4" />,
        keywords: "home top hero start",
        run: () => {
          router.push("/");
          window.scrollTo({ top: 0, behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-about",
        group: "Navigation",
        label: "About",
        subtitle: "01 · Snapshot & background",
        shortcut: "A",
        icon: <User className="size-4" />,
        keywords: "about bio snapshot linux indore",
        run: () => {
          router.push("/#about");
          onClose();
        },
      },
      {
        id: "nav-experience",
        group: "Navigation",
        label: "Experience",
        subtitle: "02 · Work, education & certs",
        shortcut: "E",
        icon: <Briefcase className="size-4" />,
        keywords: "experience intern intacht xoidlabs sgsits education",
        run: () => {
          router.push("/#experience");
          onClose();
        },
      },
      ...(siteConfig.showProjects ? [
        {
          id: "nav-projects",
          group: "Navigation" as const,
          label: "Projects",
          subtitle: "03 · Featured showcase",
          shortcut: "P",
          icon: <FolderGit2 className="size-4" />,
          keywords: "projects showcase builds",
          run: () => {
            router.push("/#projects");
            onClose();
          },
        },
        {
          id: "nav-archive",
          group: "Navigation" as const,
          label: "Project Archive",
          subtitle: "/projects · Full catalog",
          icon: <ArrowUpRight className="size-4" />,
          keywords: "archive catalog all projects",
          run: () => {
            router.push("/projects");
            onClose();
          },
        },
      ] : []),
      {
        id: "nav-blog",
        group: "Navigation",
        label: "Blog",
        subtitle: "/blog · Personal writing",
        icon: <BookOpen className="size-4" />,
        keywords: "blog articles writing linux arch journey posts",
        run: () => {
          router.push("/blog");
          onClose();
        },
      },
      {
        id: "nav-skills",
        group: "Navigation",
        label: "Skills & Technologies",
        subtitle: `${siteConfig.showProjects ? "04" : "03"} · Stack & tools`,
        shortcut: "S",
        icon: <Code2 className="size-4" />,
        keywords: "skills tech python pytorch linux vllm robotics",
        run: () => {
          router.push("/#skills");
          onClose();
        },
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Contact",
        subtitle: "Get in touch",
        icon: <Mail className="size-4" />,
        keywords: "contact email collaborate hire freelance",
        run: () => {
          router.push("/#contact");
          onClose();
        },
      },
      {
        id: "action-theme",
        group: "Actions",
        label:
          resolvedTheme === "dark"
            ? "Switch to Light Mode"
            : "Switch to Dark Mode",
        subtitle: "Toggle appearance",
        shortcut: "T",
        icon:
          resolvedTheme === "dark" ? (
            <Sun className="size-4" />
          ) : (
            <Moon className="size-4" />
          ),
        keywords: "theme dark light toggle mode appearance",
        run: () => {
          playTick(resolvedTheme === "dark" ? 680 : 480, 0.02);
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          onClose();
        },
      },
      ...(onToggleBg
        ? [
            {
              id: "action-toggle-bg",
              group: "Actions" as const,
              label: bgEnabled
                ? "Disable Background Beams"
                : "Enable Background Beams",
              subtitle: "Crosshair grid & firing pulses",
              shortcut: "B",
              icon: <Sparkles className="size-4" />,
              keywords: "background fx animation beams crosshairs grid toggle",
              run: () => {
                playTick(bgEnabled ? 440 : 640, 0.018);
                onToggleBg();
                onClose();
              },
            },
          ]
        : []),
      {
        id: "action-copy-email",
        group: "Actions",
        label: "Copy Email Address",
        subtitle: siteConfig.socials.email,
        shortcut: "C",
        icon:
          copiedId === "action-copy-email" ? (
            <Check className="size-4 text-emerald-500" />
          ) : (
            <Copy className="size-4" />
          ),
        keywords: "copy email mail gmail contact",
        run: () => {
          void navigator.clipboard.writeText(siteConfig.socials.email);
          setCopiedId("action-copy-email");
          playTick(720, 0.02);
          setTimeout(() => {
            setCopiedId(null);
            onClose();
          }, 550);
        },
      },
      {
        id: "social-github",
        group: "Socials",
        label: "GitHub",
        subtitle: `@${siteConfig.github.username}`,
        icon: <GitHubIcon className="size-4" />,
        keywords: "github git code repos profile",
        run: () => {
          window.open(siteConfig.socials.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "social-linkedin",
        group: "Socials",
        label: "LinkedIn",
        subtitle: "Connect on LinkedIn",
        icon: <LinkedInIcon className="size-4" />,
        keywords: "linkedin career profile network",
        run: () => {
          window.open(
            siteConfig.socials.linkedin,
            "_blank",
            "noopener,noreferrer"
          );
          onClose();
        },
      },
      {
        id: "social-x",
        group: "Socials",
        label: "X (Twitter)",
        subtitle: siteConfig.socials.xHandle,
        icon: <XIcon className="size-3.5" />,
        keywords: "x twitter social posts",
        run: () => {
          window.open(siteConfig.socials.x, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ],
    [bgEnabled, copiedId, onClose, onToggleBg, resolvedTheme, router, setTheme]
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.subtitle ?? "").toLowerCase().includes(q) ||
        item.keywords.includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const handleClose = React.useCallback(() => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  }, [onClose]);

  React.useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
  }, [open]);

  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) =>
          filtered.length > 0 ? (i + 1) % filtered.length : 0
        );
        playTick(420, 0.01);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) =>
          filtered.length > 0 ? (i - 1 + filtered.length) % filtered.length : 0
        );
        playTick(460, 0.01);
        return;
      }
      if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtered, handleClose, open, selectedIndex]);

  const groups: Array<CommandItem["group"]> = [
    "Navigation",
    "Actions",
    "Socials",
  ];

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-3 pt-4 sm:px-4 sm:pt-[14vh]"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="size-4 text-[var(--fg-subtle)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Jump to a section, run an action..."
                className="w-full bg-transparent text-base text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:outline-none sm:text-sm"
              />
              <kbd className="hidden rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-subtle)] sm:inline">
                ESC
              </kbd>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close command palette"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-muted)] sm:hidden cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[min(60dvh,340px)] overflow-y-auto overscroll-contain p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-[var(--fg-subtle)]">
                  No matches for &ldquo;{query}&rdquo;
                </div>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((i) => i.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <div className="px-2.5 pb-1 pt-2 font-mono text-[10px] font-medium uppercase tracking-widest text-[var(--fg-subtle)]">
                        {group}
                      </div>
                      {groupItems.map((item) => {
                        const flatIdx = filtered.findIndex(
                          (f) => f.id === item.id
                        );
                        const isSelected = flatIdx === selectedIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setSelectedIndex(flatIdx)}
                            onClick={item.run}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[var(--bg-subtle)] text-[var(--fg)]"
                                : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] ${
                                  isSelected
                                    ? "bg-[var(--bg-elevated)] text-[var(--fg)]"
                                    : "bg-[var(--bg)] text-[var(--fg-muted)]"
                                }`}
                              >
                                {item.icon}
                              </span>
                              <div className="min-w-0">
                                <div className="truncate text-sm font-medium text-[var(--fg)]">
                                  {item.label}
                                </div>
                                {item.subtitle && (
                                  <div className="truncate font-mono text-[11px] text-[var(--fg-subtle)]">
                                    {item.subtitle}
                                  </div>
                                )}
                              </div>
                            </div>
                            {item.shortcut && (
                              <kbd className="shrink-0 rounded-md border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-subtle)]">
                                {item.shortcut}
                              </kbd>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg)]/60 px-4 py-2 font-mono text-[10px] text-[var(--fg-subtle)]">
              <div className="hidden items-center gap-3 sm:flex">
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-[var(--border)] px-1 py-0.5">
                    ↑↓
                  </kbd>
                  navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-[var(--border)] px-1 py-0.5">
                    ↵
                  </kbd>
                  select
                </span>
              </div>
              <span className="sm:hidden">Tap any item to jump</span>
              <span className="truncate">{siteConfig.domain}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
