"use client";

import * as React from "react";
import { useTheme } from "next-themes";

interface Beam {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  ambient: boolean;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

const DESKTOP_GRID = 36;
const MOBILE_GRID = 44;
const CURSOR_RADIUS = 165;
const BEAM_FLARE_RADIUS = 38;

/**
 * Magnetic CAD Crosshair Grid fused with 4-way orthogonal firing beams.
 * - Crosshairs swell, brighten, and pull subtly toward the cursor.
 * - Clicking snaps to the nearest crosshair intersection and fires 4 beams (↑ ↓ ← →).
 * - Crosshairs flare up dynamically as beams travel across them.
 * - Occasional quiet ambient beams keep the canvas subtly alive when idle.
 */
export function CrosshairBeamBg({ enabled = true }: { enabled?: boolean }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const themeRef = React.useRef(resolvedTheme);

  React.useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let grid = width < 640 ? MOBILE_GRID : DESKTOP_GRID;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const beams: Beam[] = [];
    const ripples: Ripple[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      grid = width < 640 ? MOBILE_GRID : DESKTOP_GRID;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getRgb = () =>
      themeRef.current === "light" ? "16, 16, 20" : "240, 240, 245";

    const snap = (val: number) =>
      Math.round((val - grid / 2) / grid) * grid + grid / 2;

    const spawnAmbientBeam = () => {
      if (beams.filter((b) => b.ambient).length >= 3) return;
      const horiz = Math.random() > 0.5;
      const dir = Math.random() > 0.5 ? 1 : -1;
      if (horiz) {
        const rows = Math.max(1, Math.floor(height / grid));
        const row = Math.floor(Math.random() * rows);
        beams.push({
          x: dir === 1 ? -70 : width + 70,
          y: row * grid + grid / 2,
          vx: dir * (2.0 + Math.random() * 1.4),
          vy: 0,
          len: 64 + Math.random() * 48,
          life: 1,
          ambient: true,
        });
      } else {
        const cols = Math.max(1, Math.floor(width / grid));
        const col = Math.floor(Math.random() * cols);
        beams.push({
          x: col * grid + grid / 2,
          y: dir === 1 ? -70 : height + 70,
          vx: 0,
          vy: dir * (1.8 + Math.random() * 1.2),
          len: 58 + Math.random() * 42,
          life: 1,
          ambient: true,
        });
      }
    };

    const fireFrom = (clientX: number, clientY: number) => {
      const sx = snap(clientX);
      const sy = snap(clientY);
      const speed = 5.4;
      const dirs: Array<[number, number]> = [
        [speed, 0],
        [-speed, 0],
        [0, speed],
        [0, -speed],
      ];

      for (const [vx, vy] of dirs) {
        beams.push({
          x: sx,
          y: sy,
          vx,
          vy,
          len: 78,
          life: 1,
          ambient: false,
        });
      }

      ripples.push({ x: sx, y: sy, r: 0, alpha: 0.9 });

      // Keep array bounded
      if (beams.length > 28) {
        beams.splice(0, beams.length - 28);
      }
    };

    const drawStatic = () => {
      const rgb = getRgb();
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = `rgba(${rgb}, 0.12)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let y = grid / 2; y < height; y += grid) {
        for (let x = grid / 2; x < width; x += grid) {
          ctx.moveTo(x - 2.2, y);
          ctx.lineTo(x + 2.2, y);
          ctx.moveTo(x, y - 2.2);
          ctx.lineTo(x, y + 2.2);
        }
      }
      ctx.stroke();
    };

    resize();

    if (prefersReduced) {
      const onReducedResize = () => {
        resize();
        drawStatic();
      };
      drawStatic();
      window.addEventListener("resize", onReducedResize);
      return () => {
        window.removeEventListener("resize", onReducedResize);
      };
    }

    // Start with two subtle ambient beams
    spawnAmbientBeam();
    spawnAmbientBeam();
    const ambientInterval = window.setInterval(spawnAmbientBeam, 2800);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      // Avoid distracting bursts while typing inside inputs
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      fireFrom(e.clientX, e.clientY);
    };

    const render = () => {
      const rgb = getRgb();
      const isLight = themeRef.current === "light";
      ctx.clearRect(0, 0, width, height);

      // Update ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].r += 4.8;
        ripples[i].alpha *= 0.945;
        if (ripples[i].alpha < 0.02) ripples.splice(i, 1);
      }

      // Advance beams
      for (let i = beams.length - 1; i >= 0; i--) {
        const b = beams[i];
        b.x += b.vx;
        b.y += b.vy;
        if (!b.ambient) {
          b.life -= 0.011;
        }
        const off =
          b.x < -140 ||
          b.x > width + 140 ||
          b.y < -140 ||
          b.y > height + 140 ||
          b.life <= 0;
        if (off) {
          beams.splice(i, 1);
        }
      }

      // Subtle anchor glow at nearest intersection under cursor
      if (pointer.active) {
        const sx = snap(pointer.x);
        const sy = snap(pointer.y);
        const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 76);
        glow.addColorStop(0, `rgba(${rgb}, ${isLight ? 0.09 : 0.12})`);
        glow.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(sx - 76, sy - 76, 152, 152);
      }

      // Draw magnetic crosshairs (flaring as cursor, ripples, or beams pass)
      const baseAlpha = isLight ? 0.1 : 0.11;
      for (let y = grid / 2; y < height; y += grid) {
        for (let x = grid / 2; x < width; x += grid) {
          let prox = 0;
          let ox = 0;
          let oy = 0;

          if (pointer.active) {
            const dx = pointer.x - x;
            const dy = pointer.y - y;
            const dist = Math.hypot(dx, dy);
            if (dist < CURSOR_RADIUS) {
              prox = 1 - dist / CURSOR_RADIUS;
              const pull = prox * prox * 6.5;
              if (dist > 0.1) {
                ox = (dx / dist) * pull;
                oy = (dy / dist) * pull;
              }
            }
          }

          let rippleBoost = 0;
          for (const rp of ripples) {
            const band = Math.abs(Math.hypot(x - rp.x, y - rp.y) - rp.r);
            if (band < 30) {
              rippleBoost = Math.max(
                rippleBoost,
                (1 - band / 30) * rp.alpha * 0.78
              );
            }
          }

          let beamFlare = 0;
          for (const b of beams) {
            const bd = Math.hypot(x - b.x, y - b.y);
            if (bd < BEAM_FLARE_RADIUS) {
              const weight = b.ambient ? 0.55 : 1;
              beamFlare = Math.max(
                beamFlare,
                (1 - bd / BEAM_FLARE_RADIUS) * b.life * weight
              );
            }
          }

          const influence = Math.min(1, prox * 0.9 + rippleBoost + beamFlare);
          const arm = 2.0 + influence * 4.4;
          const alpha = baseAlpha + influence * (isLight ? 0.56 : 0.68);

          ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
          ctx.lineWidth = 0.95 + influence * 0.45;
          ctx.beginPath();
          ctx.moveTo(x + ox - arm, y + oy);
          ctx.lineTo(x + ox + arm, y + oy);
          ctx.moveTo(x + ox, y + oy - arm);
          ctx.lineTo(x + ox, y + oy + arm);
          ctx.stroke();
        }
      }

      // Draw orthogonal firing beams riding along the crosshair axes
      for (const b of beams) {
        const mag = Math.hypot(b.vx, b.vy) || 1;
        const tx = b.x - (b.vx / mag) * b.len;
        const ty = b.y - (b.vy / mag) * b.len;

        const grad = ctx.createLinearGradient(tx, ty, b.x, b.y);
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(
          0.7,
          `rgba(${rgb}, ${b.life * (b.ambient ? 0.16 : 0.42)})`
        );
        grad.addColorStop(
          1,
          `rgba(${rgb}, ${b.life * (b.ambient ? 0.4 : isLight ? 0.72 : 0.9)})`
        );

        ctx.strokeStyle = grad;
        ctx.lineWidth = b.ambient ? 1.1 : 1.75;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        // Crisp beam head spark
        if (!b.ambient) {
          ctx.fillStyle = `rgba(${rgb}, ${b.life * (isLight ? 0.85 : 0.95)})`;
          ctx.beginPath();
          ctx.arc(b.x, b.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(ambientInterval);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full opacity-90 [mask-image:radial-gradient(ellipse_95%_82%_at_50%_28%,black_42%,rgba(0,0,0,0.48)_78%,rgba(0,0,0,0.22)_100%)]"
      />
    </div>
  );
}
