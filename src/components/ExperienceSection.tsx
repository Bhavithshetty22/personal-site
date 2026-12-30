"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Asterisk, Check, MoveHorizontal } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const item = PORTFOLIO.experience[0];
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const beforeLayerRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const beforeBadgeRef = useRef<HTMLSpanElement>(null);
  const afterBadgeRef = useRef<HTMLSpanElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);

  const applySplit = (percent: number) => {
    const clamped = Math.max(0, Math.min(100, percent));
    if (beforeLayerRef.current) {
      beforeLayerRef.current.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    }
    if (dividerRef.current) {
      dividerRef.current.style.left = `${clamped}%`;
    }
    if (beforeBadgeRef.current) {
      beforeBadgeRef.current.style.opacity = clamped > 14 ? "1" : "0.2";
    }
    if (afterBadgeRef.current) {
      afterBadgeRef.current.style.opacity = clamped < 86 ? "1" : "0.35";
    }
    if (rangeRef.current) {
      rangeRef.current.value = String(Math.round(clamped));
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      // Show the finished "After" state cleanly if user prefers reduced motion
      applySplit(0);
      return;
    }

    const proxy = { pct: 100 };
    applySplit(proxy.pct);

    const ctx = gsap.context(() => {
      gsap.to(proxy, {
        pct: 0,
        ease: "none",
        onUpdate: () => applySplit(proxy.pct),
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.6,
          start: "top top",
          end: "+=1100",
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 100);

    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
  }, []);

  if (!item) return null;

  return (
    <section
      ref={sectionRef}
      id="exp"
      className="exp-section relative bg-black text-[#f7f7f5] px-[5vw] min-h-screen flex items-center overflow-hidden"
      data-m={PORTFOLIO.commits.exp}
      aria-labelledby="exp-heading"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Top strip */}
        <div className="exp-meta">
          <h2
            id="exp-heading"
            className="flex items-center gap-2 text-[12px] font-normal uppercase tracking-[0.16em] text-[#cfcfcc]"
            style={{
              fontFamily: "var(--font-figtree), Figtree, sans-serif",
              fontSize: "12px",
            }}
          >
            <Asterisk className="w-4 h-4 text-[#ff6a13]" strokeWidth={2.5} />
            <span>Experience</span>
          </h2>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#ff6a13]/45 bg-[#ff6a13]/10 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ff6a13]">
            {item.label}
          </span>
        </div>

        <div className="exp-rule" aria-hidden="true" />

        {/* Main 2-column showcase */}
        <div className="exp-showcase">
          {/* Left: Company, role/dates, real contributions */}
          <div className="space-y-8">
            <div className="space-y-3">
              <h3 className="exp-monument">{item.company}</h3>

              {(item.role || item.period) && (
                <p className="text-sm font-medium text-white/60">
                  {[item.role, item.period].filter(Boolean).join(" • ")}
                </p>
              )}

              <p className="text-[clamp(1.15rem,1.8vw,1.45rem)] leading-[1.45] text-white/85 max-w-[34ch]">
                {item.description}
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-white/45">
                What I Worked On
              </p>
              <ul className="space-y-3.5">
                {item.highlights.map((line, idx) => (
                  <li key={idx} className="exp-diff-line">
                    <span className="exp-check" aria-hidden="true">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                    </span>
                    <span className="text-[16px] leading-relaxed text-white/85">
                      {line}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs border border-white/18 text-white/75"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Automated scroll-driven Before -> After wipe (still draggable if desired) */}
          <div className="exp-visual">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-white/50 mb-4">
              <span>Before</span>
              <span className="text-[#ff6a13]">Scrolls automatically</span>
              <span>After</span>
            </div>

            <div
              ref={frameRef}
              className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-white/15 bg-black select-none"
            >
              {/* AFTER image (full background revealed as divider sweeps left) */}
              {item.afterImage && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.afterImage}
                  alt={`${item.company} after redesign`}
                  className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none"
                  draggable={false}
                />
              )}

              {/* BEFORE image (clipped overlay swept automatically by GSAP ScrollTrigger) */}
              {item.beforeImage && (
                <div
                  ref={beforeLayerRef}
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{ clipPath: "inset(0 0% 0 0)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.beforeImage}
                    alt={`${item.company} before redesign`}
                    className="w-full h-full object-cover object-top"
                    draggable={false}
                  />
                </div>
              )}

              {/* Corner badges fading subtly as the sweep completes */}
              <span
                ref={beforeBadgeRef}
                className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-sm text-[10px] font-mono uppercase tracking-[0.14em] text-white/90 border border-white/20 transition-opacity duration-200"
              >
                Before
              </span>
              <span
                ref={afterBadgeRef}
                className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#ff6a13] text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-black transition-opacity duration-200"
              >
                After
              </span>

              {/* Sweeping orange divider & handle */}
              <div
                ref={dividerRef}
                className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#ff6a13] shadow-[0_0_16px_rgba(255,106,19,0.7)]"
                style={{ left: "100%" }}
                aria-hidden="true"
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#ff6a13] text-black border-2 border-white shadow-xl flex items-center justify-center">
                  <MoveHorizontal className="w-4 h-4" strokeWidth={2.5} />
                </div>
              </div>

              {/* Optional manual override via mouse drag, touch, or arrow keys */}
              <input
                ref={rangeRef}
                type="range"
                min={0}
                max={100}
                defaultValue={100}
                onChange={(e) => applySplit(Number(e.target.value))}
                aria-label={`Compare before and after screenshots for ${item.company}`}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10 touch-pan-y"
              />
            </div>
          </div>
        </div>

        <div className="exp-rule" aria-hidden="true" />
      </div>
    </section>
  );
}
