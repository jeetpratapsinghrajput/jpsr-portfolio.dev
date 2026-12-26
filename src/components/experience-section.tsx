"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronDown, GraduationCap } from "lucide-react";
import { siteConfig, type ExperienceItem } from "@/data/site";
import {
  EASE_OUT_EXPO,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "@/components/motion-primitives";
import { playTick } from "@/lib/sound";

function ExperienceCard({
  item,
  defaultOpen = false,
}: {
  item: ExperienceItem;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <SpotlightCard className="p-5 sm:p-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[15px] font-semibold tracking-tight text-[var(--fg)]">
                {item.role}
              </h3>
              <span className="text-[var(--fg-subtle)]">·</span>
              {item.companyUrl ? (
                <a
                  href={item.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-medium text-[var(--fg-muted)] underline-offset-4 hover:text-[var(--fg)] hover:underline"
                >
                  {item.company}
                </a>
              ) : (
                <span className="text-[15px] font-medium text-[var(--fg-muted)]">
                  {item.company}
                </span>
              )}
            </div>
            {item.type && (
              <p className="mt-0.5 font-mono text-[11px] text-[var(--fg-subtle)]">
                {item.type}
              </p>
            )}
          </div>

          <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--fg-subtle)]">
            {item.period}
          </span>
        </div>

        <p className="text-[13.5px] leading-relaxed text-[var(--fg-muted)]">
          {item.summary}
        </p>

        {/* Expandable highlights (ramx.in + chanhdai tree-line style) */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="highlights"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="overflow-hidden"
            >
              <ul className="mt-1 space-y-2 border-l border-[var(--border-strong)] pl-4 pt-1">
                {item.highlights.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="relative text-[13px] leading-relaxed text-[var(--fg-muted)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-[9px] -left-[16px] h-px w-2.5 bg-[var(--border-strong)]"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              {item.tags && item.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => {
              playTick(open ? 450 : 570, 0.015);
              setOpen((p) => !p);
            }}
            aria-expanded={open}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--fg-subtle)] transition-colors hover:text-[var(--fg)] cursor-pointer"
          >
            <span>{open ? "Hide highlights" : "Expand highlights"}</span>
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="inline-flex"
            >
              <ChevronDown className="size-3.5" />
            </motion.span>
          </button>
        </div>
      </div>
    </SpotlightCard>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24">
      <SectionHeader index="02" title="Experience" meta="2 roles" />

      <div className="space-y-3">
        {siteConfig.experience.map((item, idx) => (
          <Reveal key={`${item.company}-${item.role}`} delay={idx * 0.06}>
            <ExperienceCard item={item} defaultOpen={idx === 0} />
          </Reveal>
        ))}
      </div>

      {/* Compact Education & Certifications Row */}
      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
        <Reveal delay={0.12}>
          <SpotlightCard className="h-full p-5">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
              <GraduationCap className="size-3.5" />
              Education
            </div>
            {siteConfig.education.map((edu) => (
              <div key={edu.institution} className="mt-3">
                <div className="flex flex-col items-start justify-between gap-1 sm:flex-row sm:gap-2">
                  <h3 className="text-[13.5px] font-semibold leading-snug text-[var(--fg)]">
                    {edu.degree}
                  </h3>
                  <span className="shrink-0 font-mono text-[10px] tabular-nums text-[var(--fg-subtle)]">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {edu.institution}
                </p>
                {edu.notes && (
                  <p className="mt-2 font-mono text-[11px] leading-relaxed text-[var(--fg-subtle)]">
                    {edu.notes}
                  </p>
                )}
              </div>
            ))}
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.18}>
          <SpotlightCard className="h-full p-5">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
              <Award className="size-3.5" />
              Certifications
            </div>
            <ul className="mt-3 space-y-2.5">
              {siteConfig.certifications.map((cert) => (
                <li key={cert.title} className="space-y-0.5">
                  <p className="text-[13px] font-medium leading-snug text-[var(--fg)]">
                    {cert.title}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--fg-subtle)]">
                    {cert.issuer}
                  </p>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
