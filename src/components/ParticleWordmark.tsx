"use client";

import React, { useEffect, useRef } from "react";

interface Dot {
  ox: number;
  oy: number;
  x: number;
  y: number;
  baseRadius: number;
  heat: number;
}

interface ParticleWordmarkProps {
  text: string;
  align?: "center" | "left";
  fontSizeRatio?: number;
  minFontSize?: number;
  maxFontSize?: number;
  dotGap?: number;
  className?: string;
}

/**
 * Halftone dot-matrix wordmark with radial magnetic-void lensing on hover:
 * dots smoothly part to form a clean circular cavity around the cursor,
 * bunching along the rim with an orange-to-peach-to-white thermal gradient.
 */
export function ParticleWordmark({
  text,
  align = "center",
  fontSizeRatio = 0.235,
  minFontSize = 88,
  maxFontSize = 360,
  dotGap,
  className = "w-full overflow-hidden pt-2 -mb-[0.04em] select-none",
}: ParticleWordmarkProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let dots: Dot[] = [];
    let rafId = 0;
    let width = 0;
    let height = 0;
    let gap = 7;

    // Smoothly tracked pointer position
    const target = { x: -9999, y: -9999, active: 0 };
    const pointer = { x: -9999, y: -9999, active: 0 };

    const buildDots = () => {
      const rect = wrapper.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      const fontSize = Math.min(
        Math.max(width * fontSizeRatio, minFontSize),
        maxFontSize
      );
      height = Math.round(fontSize * 0.94);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d");
      if (!octx) return;

      octx.clearRect(0, 0, width, height);
      octx.fillStyle = "#ffffff";
      octx.textAlign = align;
      octx.textBaseline = "middle";
      octx.font = `400 ${fontSize}px "Anton", sans-serif`;
      octx.fillText(text, align === "left" ? 6 : width / 2, height * 0.54);

      const img = octx.getImageData(0, 0, width, height).data;
      gap = dotGap ?? (width < 640 ? 5 : 6);
      const maxRadius = gap * 0.41;
      const next: Dot[] = [];

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const alpha = img[(y * width + x) * 4 + 3];
          if (alpha > 110) {
            // Subtle halftone sizing from alpha edge for crisp rounded letter contours
            const edgeFactor = Math.min(1, alpha / 235);
            next.push({
              ox: x,
              oy: y,
              x,
              y,
              baseRadius: maxRadius * (0.55 + 0.45 * edgeFactor),
              heat: 0,
            });
          }
        }
      }

      dots = next;
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#f7f7f5";
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        ctx.beginPath();
        ctx.arc(d.ox, d.oy, d.baseRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Ease pointer & activation intensity smoothly
      pointer.x += (target.x - pointer.x) * 0.22;
      pointer.y += (target.y - pointer.y) * 0.22;
      pointer.active += (target.active - pointer.active) * 0.14;

      const fieldRadius = Math.max(48, Math.min(72, width * 0.052));
      const innerVoid = fieldRadius * 0.34;

      // Soft warm outer rim halo matching the reference screenshot
      if (pointer.active > 0.02) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          innerVoid * 0.75,
          pointer.x,
          pointer.y,
          fieldRadius * 1.08
        );
        glow.addColorStop(0, "rgba(0, 0, 0, 0)");
        glow.addColorStop(0.45, `rgba(255, 90, 38, ${0.22 * pointer.active})`);
        glow.addColorStop(0.75, `rgba(255, 132, 92, ${0.1 * pointer.active})`);
        glow.addColorStop(1, "rgba(255, 90, 38, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, fieldRadius * 1.08, 0, Math.PI * 2);
        ctx.fill();
      }

      const ease = 0.2;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let tx = d.ox;
        let ty = d.oy;
        let targetHeat = 0;

        if (pointer.active > 0.01) {
          const dx = d.ox - pointer.x;
          const dy = d.oy - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < fieldRadius && dist > 0.001) {
            const nx = dx / dist;
            const ny = dy / dist;

            // Smooth radial lens mapping: creates a clean black circular hole
            // and compresses inner dots cleanly along curved stream lines
            const t = dist / fieldRadius; // 0 at center -> 1 at field edge
            const lensedDist =
              innerVoid +
              (fieldRadius - innerVoid) * Math.pow(t, 0.82);
            const blendedDist =
              dist + (lensedDist - dist) * pointer.active;

            tx = pointer.x + nx * blendedDist;
            ty = pointer.y + ny * blendedDist;

            // Thermal rim falloff: strongest orange right on the cavity edge
            targetHeat = Math.pow(1 - t, 1.35) * pointer.active;
          }
        }

        d.x += (tx - d.x) * ease;
        d.y += (ty - d.y) * ease;
        d.heat += (targetHeat - d.heat) * 0.22;

        if (d.heat > 0.025) {
          // 3-stop thermal ramp: off-white (#f7f7f5) -> soft coral (#ff9e7d) -> orange (#ff531a)
          let r: number;
          let g: number;
          let b: number;
          if (d.heat < 0.5) {
            const k = d.heat * 2;
            r = Math.round(247 + (255 - 247) * k);
            g = Math.round(247 + (158 - 247) * k);
            b = Math.round(245 + (125 - 245) * k);
          } else {
            const k = (d.heat - 0.5) * 2;
            r = 255;
            g = Math.round(158 + (83 - 158) * k);
            b = Math.round(125 + (26 - 125) * k);
          }
          ctx.fillStyle = `rgb(${r},${g},${b})`;
        } else {
          ctx.fillStyle = "#f7f7f5";
        }

        // Displaced rim dots plump up subtly without over-distorting
        const radius = d.baseRadius * (1 + d.heat * 0.22);
        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    let isVisible = true;
    let ready = false;
    let running = false;

    const ensureLoop = () => {
      if (prefersReduced || !ready || !isVisible || running) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      running = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const start = async () => {
      try {
        await document.fonts.load('400 200px "Anton"');
        await document.fonts.ready;
      } catch {
        // Proceed immediately if Font Loading API is unavailable
      }
      buildDots();
      ready = true;
      drawStatic();
      ensureLoop();
    };

    start();

    // Pause canvas RAF completely when scrolled off-screen to keep scroll silky 60fps
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) {
          ensureLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(wrapper);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      // Snap pointer on first entry so the void doesn't sweep from offscreen
      if (target.active === 0) {
        pointer.x = nx;
        pointer.y = ny;
      }
      target.x = nx;
      target.y = ny;
      target.active = 1;
      ensureLoop();
    };

    const onLeave = () => {
      target.active = 0;
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        buildDots();
        if (prefersReduced || !running) drawStatic();
      }, 150);
    };

    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointercancel", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      io.disconnect();
      stopLoop();
      window.clearTimeout(resizeTimer);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointercancel", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [text, align, fontSizeRatio, minFontSize, maxFontSize, dotGap]);

  return (
    <div
      ref={wrapperRef}
      className={className}
      aria-label={text}
      role="img"
    >
      <canvas ref={canvasRef} className="block w-full touch-pan-y" />
    </div>
  );
}
