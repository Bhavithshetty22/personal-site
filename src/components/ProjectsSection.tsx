"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";
import { useProjectTransition } from "./CommitTransition";

export function ProjectsSection() {
  const transition = useProjectTransition();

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
          <Link
            key={project.id}
            href={`/work/${project.id}`}
            onClick={(e) => {
              if (
                transition &&
                e.button === 0 &&
                !e.metaKey &&
                !e.ctrlKey &&
                !e.shiftKey &&
                !e.altKey
              ) {
                e.preventDefault();
                transition.navigateToProject(project);
              }
            }}
            aria-label={`View ${project.title} case study`}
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
          </Link>
        ))}
      </div>
    </section>
  );
}
