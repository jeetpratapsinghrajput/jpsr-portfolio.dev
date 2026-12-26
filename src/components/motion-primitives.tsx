"use client";

import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";

export const EASE_OUT_EXPO: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

/**
 * Hairline scroll progress indicator pinned to the top viewport edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-50 h-[1.5px] origin-left bg-[var(--fg)]/75 pointer-events-none"
    />
  );
}

/**
 * Cursor-tracked radial spotlight card with hairline border highlight.
 * Uses MotionValues so mouse movement triggers zero React re-renders.
 */
export function SpotlightCard({
  children,
  className = "",
  as = "div",
  spotlightRadius = 280,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
  spotlightRadius?: number;
}) {
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const [hovered, setHovered] = React.useState(false);

  const background = useMotionTemplate`radial-gradient(${spotlightRadius}px circle at ${mouseX}px ${mouseY}px, var(--card-spotlight), transparent 72%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const MotionTag =
    as === "article"
      ? motion.article
      : as === "section"
        ? motion.section
        : motion.div;

  return (
    <MotionTag
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-[border-color,box-shadow] duration-300 hover:border-[var(--border-strong)] ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 z-0"
      />
      <div className="relative z-10 h-full">{children}</div>
    </MotionTag>
  );
}

/**
 * Subtle magnetic spring wrapper for primary CTAs and icon links.
 */
export function Magnetic({
  children,
  strength = 0.24,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Viewport-triggered subtle rise + fade reveal.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 14,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.52, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Editorial numbered section header paired with animated hairline & `+` marker.
 */
export function SectionHeader({
  index,
  title,
  meta,
}: {
  index: string;
  title: string;
  meta?: string;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <motion.span
        initial={{ opacity: 0, x: -6 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
        className="font-mono text-xs tracking-wider text-[var(--fg-subtle)]"
      >
        {index}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45, delay: 0.04, ease: EASE_OUT_EXPO }}
        className="text-[1.05rem] font-semibold tracking-tight text-[var(--fg)] sm:text-xl whitespace-nowrap"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
        className="h-px flex-1 origin-left bg-[var(--border)]"
      />
      {meta && (
        <span className="hidden font-mono text-[11px] text-[var(--fg-subtle)] sm:inline whitespace-nowrap">
          {meta}
        </span>
      )}
      <motion.span
        initial={{ opacity: 0, rotate: -45 }}
        whileInView={{ opacity: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45, delay: 0.25, ease: EASE_OUT_EXPO }}
        aria-hidden="true"
        className="font-mono text-xs leading-none text-[var(--fg-subtle)] select-none"
      >
        +
      </motion.span>
    </div>
  );
}

/**
 * Chanhdai-inspired slim diagonal hatch separator between major sections.
 */
export function HatchDivider() {
  return (
    <div
      aria-hidden="true"
      className="hatch-band my-11 h-3 w-full rounded-sm border-y border-[var(--border)] opacity-75 sm:my-16"
    />
  );
}

/**
 * Cycling typing role subtitle with blinking terminal cursor.
 */
export function TypingSubtitle({ roles }: { roles: readonly string[] }) {
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [displayed, setDisplayed] = React.useState(roles[0] ?? "");
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [started, setStarted] = React.useState(false);

  React.useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), 1200);
    return () => clearTimeout(startTimer);
  }, []);

  React.useEffect(() => {
    if (!started || roles.length <= 1) return;

    const current = roles[roleIndex];
    let delay = isDeleting ? 34 : 58;

    if (!isDeleting && displayed === current) {
      delay = 1900;
      const pause = setTimeout(() => setIsDeleting(true), delay);
      return () => clearTimeout(pause);
    }

    if (isDeleting && displayed === "") {
      const next = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 120);
      return () => clearTimeout(next);
    }

    const timer = setTimeout(() => {
      setDisplayed(
        isDeleting
          ? current.slice(0, displayed.length - 1)
          : current.slice(0, displayed.length + 1)
      );
    }, delay);

    return () => clearTimeout(timer);
  }, [displayed, isDeleting, roleIndex, roles, started]);

  return (
    <div className="flex min-h-[1.75rem] items-center gap-1.5 font-mono text-sm text-[var(--fg-muted)] sm:text-[15px]">
      <span className="text-[var(--fg-subtle)] select-none" aria-hidden="true">
        ~/
      </span>
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="animate-cursor-blink inline-block h-[1.05em] w-[2px] translate-y-[1px] bg-[var(--fg)]"
      />
    </div>
  );
}

/**
 * Crisp hover character-scramble micro-interaction for short mono handles.
 */
const SCRAMBLE_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789/_-";

export function ScrambleText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const [output, setOutput] = React.useState(text);
  const frameRef = React.useRef<number | null>(null);

  function trigger() {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    let iteration = 0;

    const step = () => {
      iteration += 0.45;
      setOutput(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iteration) return text[idx];
            return SCRAMBLE_CHARS[
              Math.floor(Math.random() * SCRAMBLE_CHARS.length)
            ];
          })
          .join("")
      );

      if (iteration < text.length) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        setOutput(text);
      }
    };

    frameRef.current = requestAnimationFrame(step);
  }

  React.useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <span onMouseEnter={trigger} className={className}>
      {output}
    </span>
  );
}
