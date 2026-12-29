"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  Compass,
  FileText,
  Hammer,
  Mail,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  EASE_OUT_EXPO,
  Magnetic,
  SpotlightCard,
  TypingSubtitle,
} from "@/components/motion-primitives";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";
import { CopyButton } from "@/components/copy-button";
import { playTick } from "@/lib/sound";

const BLUR_FADE = (delay = 0) => ({
  initial: { opacity: 0, y: 12, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.55, delay, ease: EASE_OUT_EXPO },
});

export function HeroSection() {
  const [boopCount, setBoopCount] = React.useState(0);
  const [showBoop, setShowBoop] = React.useState(false);

  function handleAvatarClick() {
    playTick(520 + (boopCount % 5) * 55, 0.024);
    setBoopCount((c) => c + 1);
    setShowBoop(true);
    setTimeout(() => setShowBoop(false), 900);
  }

  const socialLinks = [
    {
      label: "GitHub",
      href: siteConfig.socials.github,
      icon: <GitHubIcon className="size-4" />,
      external: true,
    },
    {
      label: "LinkedIn",
      href: siteConfig.socials.linkedin,
      icon: <LinkedInIcon className="size-4" />,
      external: true,
    },
    {
      label: "X",
      href: siteConfig.socials.x,
      icon: <XIcon className="size-3.5" />,
      external: true,
    },
    {
      label: "Email",
      href: `mailto:${siteConfig.socials.email}`,
      icon: <Mail className="size-4" />,
      external: false,
    },
    ...(siteConfig.socials.resumeUrl
      ? [
          {
            label: "Resume",
            href: siteConfig.socials.resumeUrl,
            icon: <FileText className="size-4" />,
            external: true,
          },
        ]
      : []),
  ];

  return (
    <section className="relative pb-6 pt-6 sm:pt-10">
      <div className="flex flex-col gap-6">
        {/* Avatar + Meta Row */}
        <motion.div
          {...BLUR_FADE(0.02)}
          className="flex items-center justify-between gap-4"
        >
          <div className="relative">
            <motion.button
              type="button"
              onClick={handleAvatarClick}
              whileHover={{ scale: 1.04, rotate: -1.5 }}
              whileTap={{ scale: 0.92, rotate: 2 }}
              animate={
                boopCount > 0 ? { rotate: [0, -4, 4, 0] } : { rotate: 0 }
              }
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
              aria-label="Interactive avatar"
              className="relative block size-20 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-black shadow-[0_12px_36px_-14px_rgba(0,0,0,0.65)] sm:size-24 cursor-pointer"
            >
              <Image
                src={siteConfig.avatar}
                alt={siteConfig.name}
                fill
                priority
                sizes="(max-width: 640px) 80px, 96px"
                className="object-cover"
              />
            </motion.button>

            <AnimatePresence>
              {showBoop && (
                <motion.span
                  initial={{ opacity: 0, y: 4, scale: 0.85 }}
                  animate={{ opacity: 1, y: -6, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none absolute -top-3 -right-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg)] shadow-sm"
                >
                  {boopCount > 2 ? `x${boopCount}` : "boop"}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-col items-end gap-1 font-mono text-[11px] text-[var(--fg-subtle)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3 shrink-0" />
              {siteConfig.location}
            </span>
            <span className="truncate max-w-[190px] sm:max-w-none">
              @{siteConfig.github.username}
            </span>
          </div>
        </motion.div>

        {/* Display Name + Typing Role */}
        <div className="space-y-2.5">
          <motion.h1
            {...BLUR_FADE(0.08)}
            className="text-[1.95rem] font-bold leading-[1.12] tracking-tight text-[var(--fg)] sm:text-[2.65rem] sm:leading-[1.08]"
          >
            {siteConfig.name}
            <span className="text-[var(--fg-subtle)]">.</span>
          </motion.h1>

          <motion.div {...BLUR_FADE(0.14)}>
            <TypingSubtitle roles={siteConfig.roles} />
          </motion.div>
        </div>

        {/* Bio */}
        <motion.p
          {...BLUR_FADE(0.2)}
          className="max-w-[58ch] text-[15px] leading-relaxed text-[var(--fg-muted)]"
        >
          {siteConfig.heroBio}
        </motion.p>

        {/* CTAs & Social Icons */}
        <motion.div
          {...BLUR_FADE(0.26)}
          className="flex flex-wrap items-center gap-2.5 pt-1"
        >
          <Magnetic strength={0.18}>
            <Link
              href={siteConfig.showProjects ? "#projects" : "#experience"}
              onClick={() => playTick(580, 0.018)}
              className="group inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent-cta-bg)] px-5 text-xs font-semibold text-[var(--accent-cta-fg)] transition-transform active:scale-[0.97]"
            >
              {siteConfig.showProjects ? "See My Work" : "View Experience"}
              <ArrowDownRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
          </Magnetic>

          <CopyButton
            value={siteConfig.socials.email}
            label="Copy email"
            copiedLabel="Copied!"
            className="h-10"
          />

          <div className="flex w-full items-center gap-1.5 pt-0.5 sm:w-auto sm:pl-1 sm:pt-0">
            {socialLinks.map((item) => (
              <Magnetic key={item.label} strength={0.28}>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  title={item.label}
                  onClick={() => playTick(520, 0.012)}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                >
                  {item.icon}
                </a>
              </Magnetic>
            ))}
          </div>
        </motion.div>

        {/* 3-Card Bento Status Row */}
        <motion.div
          {...BLUR_FADE(0.32)}
          className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          <SpotlightCard className="p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
                Status
              </span>
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
            </div>
            <p className="mt-2.5 text-[13px] font-medium leading-snug text-[var(--fg)]">
              {siteConfig.availability}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[var(--fg-subtle)]">
              {siteConfig.location} · IST
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
                Building
              </span>
              <Hammer className="size-3.5 text-[var(--fg-subtle)]" />
            </div>
            <p className="mt-2.5 text-[13px] leading-snug text-[var(--fg-muted)]">
              {siteConfig.status.building}
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
                Learning
              </span>
              <Compass className="size-3.5 text-[var(--fg-subtle)]" />
            </div>
            <p className="mt-2.5 text-[13px] leading-snug text-[var(--fg-muted)]">
              {siteConfig.status.learning}
            </p>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
