"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig, type SkillCategory } from "@/data/site";
import { SectionHeader } from "@/components/motion-primitives";
import { SkillIcon } from "@/components/icons";
import { playTick } from "@/lib/sound";

const CATEGORIES: SkillCategory[] = [
  "All",
  "AI & ML",
  "Inference",
  "Robotics & Sim",
  "Systems",
  "Web & Stack",
];

export function SkillsSection() {
  const [active, setActive] = React.useState<SkillCategory>("All");

  const filtered = React.useMemo(
    () =>
      active === "All"
        ? siteConfig.skills
        : siteConfig.skills.filter((s) => s.category === active),
    [active]
  );

  return (
    <section id="skills" className="scroll-mt-24">
      <SectionHeader
        index={siteConfig.showProjects ? "04" : "03"}
        title="Skills & Technologies"
        meta={`${filtered.length} shown`}
      />

      {/* Filter Pills — single-line horizontal scroll on mobile, wrapped on sm+ */}
      <div className="no-scrollbar -mx-1 mb-5 flex flex-nowrap gap-1.5 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
        {CATEGORIES.map((category) => {
          const isActive = active === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                playTick(520, 0.012);
                setActive(category);
              }}
              className={`relative shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors sm:py-1 cursor-pointer ${
                isActive
                  ? "border-transparent text-[var(--accent-cta-fg)]"
                  : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="skill-filter-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[var(--accent-cta-bg)]"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Wrapping Pill Grid */}
      <motion.div layout className="flex flex-wrap gap-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((skill) => (
            <motion.span
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              whileHover={{ y: -2 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
            >
              <SkillIcon iconKey={skill.iconKey} />
              <span>{skill.name}</span>
            </motion.span>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
