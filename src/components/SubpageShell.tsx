"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SmoothCursor } from "./SmoothCursor";
import { ContactSection } from "./ContactSection";
import {
  ROUTE_TRANSITION_META,
  useProjectTransition,
} from "./CommitTransition";

gsap.registerPlugin(ScrollTrigger);

interface SubpageShellProps {
  activeNav: "about" | "work" | "skills" | "experience";
  label: string;
  title: string;
  subtitle?: string;
  accentColor?: string;
  children: React.ReactNode;
}

const NAV_LINKS = [
  { key: "about", href: "/about", label: "About" },
  { key: "work", href: "/work", label: "Work" },
  { key: "skills", href: "/skills", label: "Skills" },
  { key: "experience", href: "/experience", label: "Experience" },
] as const;

/**
 * Shared editorial shell for /about, /skills, and /experience subpages.
 * Matches the project case-study header, ambient gradient aura, Lenis scroll,
 * SmoothCursor, and full main-page ContactSection footer.
 */
export function SubpageShell({
  activeNav,
  label,
  title,
  subtitle,
  accentColor = "#233044",
  children,
}: SubpageShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const transition = useProjectTransition();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const meta = ROUTE_TRANSITION_META[href];
    if (
      meta &&
      transition &&
      e.button === 0 &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.altKey
    ) {
      e.preventDefault();
      transition.navigateToRoute(meta);
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.4,
      syncTouch: false,
      anchors: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.to(".sp-aura", {
        xPercent: 6,
        yPercent: -4,
        scale: 1.08,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        force3D: true,
      });

      gsap.from(".sp-hero-item", {
        y: 28,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: "power3.out",
        force3D: true,
      });
    }, rootRef);

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 160);

    return () => {
      window.clearTimeout(t);
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[#0c0c0d] text-[#f3f1e9] overflow-x-clip"
    >
      <SmoothCursor />

      {/* Top Navigation */}
      <header className="fixed top-0 inset-x-0 z-40 w-full">
        <div className="max-w-[1380px] mx-auto px-[5vw] h-[78px] flex items-center justify-between gap-6">
          <div className="flex items-center gap-9 sm:gap-11">
            <Link
              href="/"
              className="font-anton text-[20px] leading-none tracking-tight bg-[#e8e6df] text-[#111] w-[42px] h-[42px] rounded-[6px] grid place-items-center hover:bg-[#ff6a13] hover:text-black transition-colors"
              aria-label="Back to home"
            >
              B.
            </Link>

            <nav
              className="hidden sm:flex items-center gap-8 text-[14px] font-medium text-white/85"
              aria-label="Primary navigation"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={
                    link.key === activeNav
                      ? "text-white border-b border-[#ff6a13] pb-0.5"
                      : "hover:text-white transition-colors"
                  }
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f3f1e9] text-[#111] text-[13px] font-semibold hover:bg-[#ff6a13] hover:text-black transition-colors"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Ambient GPU-composited header wash */}
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px] overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="sp-aura absolute -inset-x-[15%] -top-24 h-[520px] will-change-transform"
            style={{
              background: `
                radial-gradient(ellipse 40% 70% at 22% 18%, ${accentColor} 0%, transparent 72%),
                radial-gradient(ellipse 30% 65% at 78% 20%, rgba(255,106,19,0.16) 0%, transparent 70%)
              `,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(12,12,13,0.18) 0%, rgba(12,12,13,0.78) 72%, #0c0c0d 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-[5vw] pt-[152px] sm:pt-[172px] pb-10">
          <Link
            href="/"
            className="sp-hero-item inline-flex items-center gap-2 text-[14px] font-medium text-white/85 hover:text-[#ff6a13] transition-colors group mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#ff6a13] transition-transform group-hover:-translate-x-1" />
            <span className="border-b border-white/55 pb-[1px] group-hover:border-[#ff6a13]">
              Home
            </span>
          </Link>

          <p className="sp-hero-item font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff6a13] mb-3">
            {label}
          </p>

          <h1 className="sp-hero-item font-anton uppercase text-[clamp(3.8rem,11vw,9.5rem)] leading-[0.88] tracking-[-0.015em] text-[#f3f1e9]">
            {title}
          </h1>

          {subtitle && (
            <p className="sp-hero-item mt-5 text-[16px] sm:text-[18px] leading-relaxed text-white/65 max-w-[54ch]">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <main className="relative z-10">{children}</main>

      <ContactSection homePrefix="/" />
    </div>
  );
}
