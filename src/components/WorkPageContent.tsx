"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProjectsSection } from "./ProjectsSection";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reuses the exact same stacked project cards UI from the main page,
 * wired with GSAP ScrollTrigger scale-down choreography.
 */
export function WorkPageContent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".project-card");
      cards.slice(0, -1).forEach((card, i) => {
        const nextCard = cards[i + 1];
        if (!nextCard) return;
        gsap.to(card, {
          scale: 1 - (cards.length - 1 - i) * 0.035,
          force3D: true,
          scrollTrigger: {
            trigger: nextCard,
            start: "top bottom",
            end: "top 25%",
            scrub: true,
          },
        });
      });
    }, rootRef);

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 160);
    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <ProjectsSection />
    </div>
  );
}
