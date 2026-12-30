"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { ParticleWordmark } from "./ParticleWordmark";

export function HeroSection() {
  const [timeParts, setTimeParts] = useState<[string, string, string]>([
    "--",
    "--",
    "--",
  ]);

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Date().toLocaleTimeString("en-IN", {
        timeZone: PORTFOLIO.timezone,
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const [h = "--", m = "--", s = "--"] = formatted.split(":");
      setTimeParts([h, m, s]);
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative h-screen min-h-[600px] p-0 bg-black text-[#f7f7f5] overflow-hidden"
      data-m={PORTFOLIO.commits.hero}
      aria-label="Hero"
    >
      {/* Top-left bracket monogram matching reference screenshot */}
      <a
        href="#top"
        className="hero-monogram"
        aria-label="Bhavith home"
      >
        [B.]
      </a>

      {/* Centered rounded black-and-white portrait frame with soft vignette */}
      <div className="hero-photo" aria-label={PORTFOLIO.portrait.alt}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PORTFOLIO.portrait.src} alt={PORTFOLIO.portrait.alt} />
        <div className="hero-photo-vignette" aria-hidden="true" />
      </div>

      {/* Semantic H1 for screen readers & SEO + Interactive halftone particle BHAVITH */}
      <h1 className="sr-only">{PORTFOLIO.name}</h1>
      <div className="hero-title">
        <ParticleWordmark
          text={PORTFOLIO.name}
          align="left"
          fontSizeRatio={0.34}
          minFontSize={110}
          maxFontSize={270}
          dotGap={6}
          className="w-full select-none"
        />
      </div>

      {/* Right-aligned role stack & "Discuss a project" button */}
      <div className="hero-right">
        <div className="space-y-2">
          <p className="text-[15px] sm:text-[17px] leading-[1.3] font-semibold text-white">
            {PORTFOLIO.roleLines[0]}
            <br />
            {PORTFOLIO.roleLines[1]}
          </p>
          <p className="text-[10px] uppercase tracking-[0.22em] text-white/50 leading-relaxed pt-1">
            Crafting digital
            <br />
            experiences
          </p>
        </div>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 mt-6 group"
          aria-label="Discuss a project"
        >
          <span className="px-4 py-2 rounded-full border border-white/30 bg-black/50 backdrop-blur-sm text-xs font-semibold text-white group-hover:border-[#ff6a13] group-hover:bg-[#ff6a13] group-hover:text-black transition-colors">
            Discuss a project
          </span>
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/30 bg-black/50 backdrop-blur-sm text-white group-hover:border-[#ff6a13] group-hover:text-[#ff6a13] transition-colors">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </a>
      </div>

      {/* Bottom corners: Location left + boxed IST clock right */}
      <div className="hero-foot">
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/45">
            Location
          </span>
          <span className="text-xs font-semibold uppercase tracking-wide text-white">
            Based in {PORTFOLIO.location}
          </span>
        </div>

        <div className="flex flex-col items-end gap-1">
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/45">
            Current time
          </span>
          <div className="flex items-center gap-1 tabular-nums text-xs font-semibold text-white">
            <span className="hero-clock-box">{timeParts[0]}</span>
            <span className="hero-clock-box">{timeParts[1]}</span>
            <span className="hero-clock-box">{timeParts[2]}</span>
            <span className="ml-1 text-[10px] text-white/55">IST</span>
          </div>
        </div>
      </div>
    </section>
  );
}
