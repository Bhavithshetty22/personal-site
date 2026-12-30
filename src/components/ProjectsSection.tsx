"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";
import { ProjectDrawer } from "./ProjectDrawer";

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = PORTFOLIO.projects.length;

  const activeProject =
    activeIndex !== null ? PORTFOLIO.projects[activeIndex] : null;

  return (
    <section
      id="work"
      className="relative bg-black text-[#f7f7f5] px-[4vw] sm:px-[5vw] py-[100px]"
      data-m={PORTFOLIO.commits.work}
      aria-labelledby="work-heading"
    >
      <h2 id="work-heading" className="sr-only">
        Selected work
      </h2>

      <div id="cards" className="max-w-[1440px] mx-auto">
        {PORTFOLIO.projects.map((project, i) => (
          <article
            key={project.id}
            onClick={() => setActiveIndex(i)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(i);
              }
            }}
            aria-label={`Open case study for ${project.title}`}
            className="project-card group cursor-pointer"
            style={
              {
                "--i": i,
                "--c": project.color,
              } as React.CSSProperties
            }
          >
            {/* Sleek top bar visible even when stacked beneath the next card */}
            <header className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-3 text-[13px] font-medium tracking-wide text-white/90">
                <span className="opacity-70">{project.number}</span>
                <span>{project.category}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-white/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </header>

            {/* Left column: Top title + massive clean breathing room + bottom caption */}
            <div className="project-card-left">
              <h3 className="font-anton uppercase text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[0.98] text-white">
                {project.title}
              </h3>

              <div className="space-y-2.5 max-w-[30ch]">
                <p className="text-[clamp(1.1rem,1.65vw,1.5rem)] leading-[1.28] font-medium text-white/95">
                  {project.description}
                </p>
                <p className="text-xs text-white/60 tracking-wide">
                  {project.stack.join(", ")}
                </p>
              </div>
            </div>

            {/* Right column: Dramatic tilted desktop + overlapping mobile screen */}
            <div className="project-card-right">
              <ProjectVisual project={project} compact />
            </div>
          </article>
        ))}
      </div>

      <ProjectDrawer
        project={activeProject}
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex((prev) =>
            prev === null ? null : (prev - 1 + total) % total
          )
        }
        onNext={() =>
          setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total))
        }
      />
    </section>
  );
}
