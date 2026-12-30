"use client";

import React, { useEffect } from "react";
import { X, ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectDrawer({
  project,
  onClose,
  onPrev,
  onNext,
}: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl h-full overflow-y-auto bg-[#0c0c0c] text-[#f7f7f5] border-l border-white/15 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top pastel accent bar matching the project card */}
        <div
          className="px-6 sm:px-8 py-5 text-[#141616] flex items-center justify-between gap-4"
          style={{ backgroundColor: project.color }}
        >
          <span className="font-semibold text-sm tracking-wide">
            {project.number}&emsp;{project.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/10 hover:bg-black/20 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-8 flex-1">
          <div className="space-y-3">
            <h3
              id="drawer-project-title"
              style={{ fontSize: "clamp(2.8rem, 7vw, 4.75rem)" }}
            >
              {project.title}
            </h3>
            <p className="text-lg text-white/80 leading-relaxed">
              {project.description}
            </p>
          </div>

          <ProjectVisual project={project} />

          {/* Stack chips */}
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">
              Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full text-sm border border-white/20 text-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#ff6a13]">
              Highlights
            </p>
            <ul className="space-y-3">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-base text-white/80 leading-relaxed"
                >
                  <span
                    className="mt-2.5 w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: project.color }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Optional Links */}
          <div className="pt-4 border-t border-white/15 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff6a13] text-black font-semibold text-sm hover:opacity-90 transition"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-dashed border-white/25 text-xs text-white/50">
                Add liveUrl in portfolio.ts
              </span>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/30 text-white font-semibold text-sm hover:border-[#ff6a13] transition"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-dashed border-white/25 text-xs text-white/50">
                Add githubUrl in portfolio.ts
              </span>
            )}
          </div>
        </div>

        {/* Footer Prev / Next Project switcher */}
        <div className="px-6 sm:px-8 py-4 border-t border-white/15 flex items-center justify-between gap-4 bg-black">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-[#ff6a13] transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </button>
          <span className="text-[11px] font-mono text-white/40 hidden sm:inline">
            ← / → keys to cycle
          </span>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-[#ff6a13] transition cursor-pointer"
          >
            Next
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
