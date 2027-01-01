"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownToLine, ArrowUp } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { ParticleWordmark } from "./ParticleWordmark";
import { GitHubHeatmap } from "./GitHubHeatmap";

interface ContactSectionProps {
  /** Prefix added to section hash links (e.g. "/" when rendered on /work/[slug]) */
  homePrefix?: string;
}

export function ContactSection({ homePrefix = "" }: ContactSectionProps = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const dotGridRef = useRef<HTMLDivElement>(null);
  const dotGlowRef = useRef<HTMLDivElement>(null);

  // GSAP animated background dot grid + interactive cursor glow
  useEffect(() => {
    const section = sectionRef.current;
    const dotGrid = dotGridRef.current;
    const dotGlow = dotGlowRef.current;
    if (!section || !dotGrid) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Pure GPU compositor transform drift (zero repaint cost vs backgroundPosition)
      gsap.to(dotGrid, {
        x: 20,
        y: 10,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        force3D: true,
      });

      gsap.to(dotGrid, {
        opacity: 0.78,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    // Smooth cursor spotlight following pointer over the footer
    const xTo = dotGlow
      ? gsap.quickTo(dotGlow, "x", { duration: 0.55, ease: "power3.out" })
      : null;
    const yTo = dotGlow
      ? gsap.quickTo(dotGlow, "y", { duration: 0.55, ease: "power3.out" })
      : null;

    const onMove = (e: PointerEvent) => {
      if (!dotGlow || !xTo || !yTo) return;
      const rect = section.getBoundingClientRect();
      xTo(e.clientX - rect.left);
      yTo(e.clientY - rect.top);
      gsap.to(dotGlow, { opacity: 1, duration: 0.3, overwrite: "auto" });
    };

    const onLeave = () => {
      if (!dotGlow) return;
      gsap.to(dotGlow, { opacity: 0, duration: 0.45, overwrite: "auto" });
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);

    return () => {
      ctx.revert();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const connectItems = [
    {
      label: "GitHub",
      href: PORTFOLIO.links.github || undefined,
      note: "Add GitHub URL",
    },
    {
      label: "LinkedIn",
      href: PORTFOLIO.links.linkedin || undefined,
      note: "Add LinkedIn URL",
    },
    {
      label: "Email",
      href: `mailto:${PORTFOLIO.email}`,
    },
    {
      label: "Resume",
      href: PORTFOLIO.links.resume,
      download: true,
    },
  ];

  return (
    <footer
      ref={sectionRef}
      id="contact"
      className="contact-section relative bg-black text-[#f7f7f5] overflow-hidden border-t border-white/10"
      data-m={PORTFOLIO.commits.contact}
      aria-labelledby="contact-heading"
    >
      {/* Animated dot grid background + smooth cursor glow */}
      <div ref={dotGridRef} className="contact-dot-grid" aria-hidden="true" />
      <div ref={dotGlowRef} className="contact-dot-glow" aria-hidden="true" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-[5vw] pt-20 pb-10">
        {/* Top 2-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-start">
          {/* Left column */}
          <div className="lg:col-span-6 space-y-7">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] border border-white/12 text-[10px] uppercase tracking-[0.18em] text-white/75">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff6a13]" />
              Based in {PORTFOLIO.location}
            </span>

            <div className="space-y-3">
              <h2
                id="contact-heading"
                className="font-figtree font-semibold tracking-[-0.04em] leading-[1.02] text-white"
                style={{
                  fontFamily: "var(--font-figtree), Figtree, sans-serif",
                  textTransform: "none",
                  fontSize: "clamp(2.6rem, 5.2vw, 4.75rem)",
                  maxWidth: "10.5em",
                }}
              >
                {PORTFOLIO.contact.heading}
              </h2>
              <p className="text-[16px] text-white/60 max-w-md">
                {PORTFOLIO.contact.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href={`mailto:${PORTFOLIO.email}`}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#f7f7f5] text-[#111] font-semibold text-sm hover:bg-[#ff6a13] hover:text-black transition-colors break-all"
              >
                <span className="w-2 h-2 rounded-full bg-[#ff6a13] shrink-0" />
                {PORTFOLIO.email}
              </a>

              <a
                href={PORTFOLIO.links.resume}
                download
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 border-b border-white/40 pb-0.5 hover:text-[#ff6a13] hover:border-[#ff6a13] transition-colors"
              >
                <span>Resume</span>
                <ArrowDownToLine className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right column: Links + Interactive HIRE ME heatmap */}
          <div className="lg:col-span-6 space-y-12">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/40">
                  01 / Navigation
                </p>
                <ul className="space-y-2.5 text-[15px] font-medium">
                  {PORTFOLIO.nav.map((item) => (
                    <li key={item.href}>
                      <a
                        href={`${homePrefix}${item.href}`}
                        className="text-white/85 hover:text-[#ff6a13] transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/40">
                  02 / Connect
                </p>
                <ul className="space-y-2.5 text-[15px] font-medium">
                  {connectItems.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          download={item.download || undefined}
                          target={
                            item.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            item.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="text-white/85 hover:text-[#ff6a13] transition-colors"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <span
                          className="text-white/40 cursor-default"
                          title={item.note}
                        >
                          {item.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Real live GitHub contribution heatmap (no months, click any box -> GitHub) */}
            <GitHubHeatmap
              username="Bhavithshetty22"
              profileUrl={PORTFOLIO.links.github}
            />
          </div>
        </div>

        {/* Hairline bottom bar */}
        <div className="mt-16 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
          <span>© 2027 {PORTFOLIO.displayName}. All rights reserved.</span>
          <a
            href="#top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/25 text-white/85 hover:border-[#ff6a13] hover:text-[#ff6a13] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Interactive scattering particle BHAVITH wordmark */}
      <div className="relative z-10">
        <ParticleWordmark text={PORTFOLIO.name} />
      </div>
    </footer>
  );
}
