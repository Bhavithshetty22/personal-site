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
        } bg-[#111214] text-[#111] flex flex-col`}
      >
        {project.hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.imageAlt}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        ) : (
          <>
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
                {project.id === "vishield" && (
                  <div className="space-y-2.5 text-center">
                    <p className="text-[clamp(1rem,2vw,1.45rem)] font-semibold leading-tight tracking-tight">
                      AI Voice Phishing Detection
                    </p>
                    <div className="flex items-center justify-center gap-2 text-[10px] font-semibold">
                      <span className="px-2.5 py-1 rounded-full bg-[#173a38] text-white">AASIST • 0.48% EER</span>
                      <span className="px-2.5 py-1 rounded-full border border-black/25">Whisper</span>
                      <span className="px-2.5 py-1 rounded-full border border-black/25">FastAPI</span>
                    </div>
                    <p className="text-[9px] uppercase tracking-[0.18em] text-black/55">
                      ASVspoof 2019 LA • 25,380 Samples
                    </p>
                  </div>
                )}

                {project.id === "fitsense" && (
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

                {project.id === "askora" && (
                  <div className="space-y-2.5 text-center">
                    <p className="text-[clamp(1rem,2vw,1.45rem)] font-semibold leading-tight tracking-tight">
                      Askora
                    </p>
                    <div className="max-w-[260px] mx-auto rounded-lg border border-black/15 bg-white p-2.5 text-left space-y-1.5">
                      <div className="h-2 w-3/4 rounded bg-[#233044]/20" />
                      <div className="h-2 w-1/2 rounded bg-[#233044]/10" />
                    </div>
                    <p className="text-[9px] uppercase tracking-[0.18em] text-black/55">
                      Screenshot slot: public/images/askora.jpg
                    </p>
                  </div>
                )}

                {project.id === "vstudy" && (
                  <div className="space-y-2.5 text-center">
                    <p className="text-[clamp(1rem,2vw,1.45rem)] font-semibold leading-tight tracking-tight">
                      VStudy
                    </p>
                    <div className="max-w-[260px] mx-auto grid grid-cols-2 gap-2">
                      <div className="h-10 rounded-lg border border-black/15 bg-white" />
                      <div className="h-10 rounded-lg border border-black/15 bg-white" />
                    </div>
                    <p className="text-[9px] uppercase tracking-[0.18em] text-black/55">
                      Screenshot slot: public/images/vstudy.jpg
                    </p>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* OVERLAPPING VERTICAL MOBILE SCREEN (bottom-right corner like screenshot) */}
      {compact && (
        <div
          className={`hidden sm:flex flex-col justify-between absolute -right-1 bottom-0 w-[30%] max-w-[168px] aspect-[9/19] rounded-[16px] overflow-hidden bg-[#141517] text-white border border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.85)] transition-transform duration-500 ease-out group-hover:-translate-y-2 ${
            project.mobileImage ? "p-0" : "p-3.5"
          }`}
          aria-hidden="true"
        >
          {project.mobileImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.mobileImage}
              alt=""
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
          ) : (
            <>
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
            </>
          )}
        </div>
      )}
    </div>
  );
}
