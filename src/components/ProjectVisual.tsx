"use client";

import React from "react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectVisualProps {
  project: ProjectItem;
  compact?: boolean;
}

/**
 * Editorial tilted Desktop + overlapping Mobile mockup showcase
 * inspired by the approved stacked-card reference screenshot.
 * High-contrast light/dark screens pop dramatically off each deep card color.
 */
export function ProjectVisual({ project, compact = false }: ProjectVisualProps) {
  return (
    <div
      className={`relative w-full h-full flex items-center justify-end ${
        compact ? "min-h-[280px] sm:min-h-[360px]" : "min-h-[260px]"
      }`}
      aria-label={project.imageAlt}
    >
      {/* TILTED DESKTOP SCREEN */}
      <div
        className={`relative w-[92%] sm:w-[88%] rounded-[10px] overflow-hidden shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)] border border-black/15 transition-transform duration-500 ease-out group-hover:scale-[1.015] ${
          compact ? "h-[82%] max-h-[420px] -rotate-[2deg] -translate-x-2" : "h-[240px]"
        } bg-[#f7f6f2] text-[#111] flex flex-col`}
      >
        {/* Top dark editorial masthead */}
        <div className="bg-[#111214] text-white px-5 pt-4 pb-5 flex flex-col justify-between min-h-[44%]">
          <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.2em] text-white/55">
            <span>{project.category}</span>
            <span>{project.status}</span>
          </div>
          <div className="mt-3 overflow-hidden">
            <p className="font-anton uppercase text-[clamp(2.4rem,6vw,4.8rem)] leading-[0.9] tracking-tight text-white/95 truncate">
              {project.title}
            </p>
          </div>
        </div>

        {/* Crisp white/light lower editorial canvas */}
        <div className="flex-1 bg-[#f7f6f2] text-[#141414] px-5 py-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-black/15 pb-2.5 text-[10px] font-semibold">
            <span className="tracking-tight">{project.title.toLowerCase()}</span>
            <span className="px-2.5 py-0.5 rounded-full border border-black/25 text-[9px] uppercase tracking-wider">
              {project.stack[0]}
            </span>
          </div>

          {/* Project-specific crisp editorial centerpiece */}
          <div className="my-auto py-3">
            {project.id === "credit-guard" && (
              <div className="space-y-2.5">
                <p className="text-[clamp(1rem,2vw,1.45rem)] font-semibold leading-tight tracking-tight text-center">
                  Fraud Detection for Everyday Users
                </p>
                <div className="flex items-end justify-center gap-1.5 h-12 px-6">
                  {[35, 58, 44, 80, 66, 92, 52, 74, 62, 86].map((h, idx) => (
                    <span
                      key={idx}
                      className="flex-1 rounded-t-[2px]"
                      style={{
                        height: `${h}%`,
                        backgroundColor: idx === 5 || idx === 9 ? "#233044" : "#d4d8df",
                      }}
                    />
                  ))}
                </div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-center text-black/55">
                  Genetic-Algorithm Feature Selection • F1 ≈ 0.82
                </p>
              </div>
            )}

            {project.id === "vishield" && (
              <div className="space-y-2.5 text-center">
                <p className="text-[clamp(1rem,2vw,1.45rem)] font-semibold leading-tight tracking-tight">
                  Multilingual Call-Scam Shield
                </p>
                <div className="flex items-center justify-center gap-2 text-[10px] font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-[#173a38] text-white">Hindi</span>
                  <span className="px-2.5 py-1 rounded-full border border-black/25">English</span>
                  <span className="px-2.5 py-1 rounded-full border border-black/25">Hinglish</span>
                </div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-black/55">
                  FastAPI • GPT-4o • Firebase
                </p>
              </div>
            )}

            {project.id === "netra" && (
              <div className="space-y-2 text-center">
                <p className="text-[clamp(1rem,2vw,1.45rem)] font-semibold leading-tight tracking-tight">
                  Cross-Case Evidence Graph
                </p>
                <svg viewBox="0 0 240 54" className="w-full h-12 mx-auto" fill="none" aria-hidden="true">
                  <line x1="40" y1="27" x2="120" y2="12" stroke="#141414" strokeOpacity="0.25" strokeWidth="1.5" />
                  <line x1="40" y1="27" x2="120" y2="42" stroke="#141414" strokeOpacity="0.25" strokeWidth="1.5" />
                  <line x1="120" y1="12" x2="200" y2="27" stroke="#3c3d32" strokeWidth="1.5" />
                  <line x1="120" y1="42" x2="200" y2="27" stroke="#141414" strokeOpacity="0.25" strokeWidth="1.5" />
                  <circle cx="40" cy="27" r="7" fill="#3c3d32" />
                  <circle cx="120" cy="12" r="6" fill="#ff6a13" />
                  <circle cx="120" cy="42" r="6" fill="#141414" />
                  <circle cx="200" cy="27" r="8" fill="#3c3d32" />
                </svg>
                <p className="text-[9px] uppercase tracking-[0.18em] text-black/55">
                  React • Cytoscape.js • FastAPI (Synthetic Data)
                </p>
              </div>
            )}

            {project.id === "fit-sense" && (
              <div className="space-y-2.5 text-center">
                <p className="text-[clamp(1rem,2vw,1.45rem)] font-semibold leading-tight tracking-tight">
                  Social Fitness &amp; Fashion
                </p>
                <div className="flex items-center justify-center gap-2 text-[10px] font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-[#47302a] text-white">React Native</span>
                  <span className="px-2.5 py-1 rounded-full border border-black/25">Computer Vision</span>
                </div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-black/55">
                  Cross-Platform Mobile Experience
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* OVERLAPPING VERTICAL MOBILE SCREEN (bottom-right corner like screenshot) */}
      {compact && (
        <div
          className="hidden sm:flex flex-col justify-between absolute -right-1 bottom-0 w-[30%] max-w-[168px] aspect-[9/19] rounded-[16px] overflow-hidden bg-[#141517] text-white border border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.85)] p-3.5 transition-transform duration-500 ease-out group-hover:-translate-y-2"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-1.5 text-center">
            <span className="w-8 h-1 rounded-full bg-white/25" />
            <span className="text-[7px] uppercase tracking-[0.18em] text-white/60 mt-1">
              {project.status}
            </span>
          </div>

          <div className="space-y-1.5 mt-auto">
            <p className="font-anton uppercase text-2xl leading-[0.95] text-white/95">
              {project.title}
            </p>
            <div className="flex items-center justify-between text-[8px] text-white/55 border-t border-white/15 pt-1.5">
              <span>{project.stack[0]}</span>
              <span>↓</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
