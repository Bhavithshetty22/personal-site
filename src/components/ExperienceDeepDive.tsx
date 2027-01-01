"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface CommitChapter {
  index: string;
  branch: string;
  title: string;
  detail: string;
  tools: string;
}

const COMMIT_CHAPTERS: CommitChapter[] = [
  {
    index: "01",
    branch: "feat/cms-features",
    title: "Dynamic CMS-Driven Full-Stack Features",
    detail:
      "Built scalable full-stack features across multiple client websites using PHP, JavaScript, MySQL, and WordPress—turning static pages into dynamic, CMS-driven experiences that client teams could update independently.",
    tools: "PHP, JavaScript, MySQL, WordPress",
  },
  {
    index: "02",
    branch: "arch/acf-modules",
    title: "Reusable ACF & Custom Post Type Architecture",
    detail:
      "Architected reusable backend modules using Advanced Custom Fields (ACF), custom post types, and structured content templates—significantly reducing repetitive manual content management across pages.",
    tools: "ACF, Custom Post Types, Structured Content",
  },
  {
    index: "03",
    branch: "ui/travel-booking",
    title: "Travel Platform UI/UX & Booking Redesign",
    detail:
      "Improved UI/UX for large travel platforms by redesigning booking interfaces, implementing responsive layouts for desktop and mobile, and building interactive frontend components tuned for fast rendering and smooth usability.",
    tools: "HTML/CSS, JavaScript, Responsive Design, Performance",
  },
  {
    index: "04",
    branch: "ops/agile-releases",
    title: "Agile Delivery & Multi-Client Releases",
    detail:
      "Collaborated inside an Agile development workflow using Git and GitHub—owning staging deployments, bug fixes, iterative feature enhancements, and production releases across concurrent client projects.",
    tools: "Git, GitHub, Staging Deployments, Agile",
  },
];

interface BeforeAfterSpread {
  id: string;
  number: string;
  title: string;
  caption: string;
  beforeImage: string | null;
  afterImage: string | null;
}

/**
 * Add more Before / After pairs here anytime by dropping screenshots in
 * public/images/ and setting the paths below.
 */
const REDESIGN_SPREADS: BeforeAfterSpread[] = [
  {
    id: "travel-home",
    number: "01",
    title: "Travel Platform Homepage & Search",
    caption:
      "Redesigned layout hierarchy, responsive search entry, and clearer discovery flow across desktop and mobile.",
    beforeImage: "/images/sociallords-before.jpg",
    afterImage: "/images/sociallords-after.jpg",
  },
  {
    id: "booking-interface",
    number: "02",
    title: "Booking Interface Redesign",
    caption:
      "Drop screenshots at public/images/sociallords-booking-before.jpg and sociallords-booking-after.jpg to showcase another redesign.",
    beforeImage: null,
    afterImage: null,
  },
  {
    id: "contact-acf",
    number: "03",
    title: "Contact Page & Custom Field Setup",
    caption:
      "Drop screenshots at public/images/sociallords-contact-before.jpg and sociallords-contact-after.jpg to highlight the ACF fix & UI polish.",
    beforeImage: null,
    afterImage: null,
  },
];

/**
 * Unboxed, editorial git-log dossier for SocialLords.
 * Features an interactive commit ledger and multiple Before / After spreads.
 */
export function ExperienceDeepDive() {
  const item = PORTFOLIO.experience[0];
  const rootRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Hairline rules draw smoothly on scroll
      gsap.utils.toArray<HTMLElement>(".ex-rule").forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: rule,
              start: "top 95%",
              end: "top 68%",
              scrub: true,
            },
          }
        );
      });

      // 2. Monumental SOCIALLORDS banner glides smoothly on scroll
      gsap.fromTo(
        ".ex-company-banner",
        { xPercent: -4, opacity: 0.25 },
        {
          xPercent: 0,
          opacity: 1,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: ".ex-company-banner",
            start: "top 96%",
            end: "top 58%",
            scrub: true,
          },
        }
      );

      // 3. Commit ledger rows stagger smoothly on scroll
      gsap.fromTo(
        ".ex-ledger-row",
        { x: -28, opacity: 0.12 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: ".ex-ledger",
            start: "top 92%",
            end: "top 52%",
            scrub: true,
          },
        }
      );

      // 4. Right reading pane glides gently into place
      gsap.fromTo(
        ".ex-detail-pane",
        { y: 36, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: ".ex-ledger",
            start: "top 90%",
            end: "top 56%",
            scrub: true,
          },
        }
      );

      // 5. Before & After heading slide reveal
      gsap.fromTo(
        ".ex-spread-heading",
        { y: 32, opacity: 0.1 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: ".ex-spread-heading",
            start: "top 94%",
            end: "top 68%",
            scrub: true,
          },
        }
      );

      // 6. Each Before / After spread animates with opposing vertical parallax
      gsap.utils.toArray<HTMLElement>(".ex-spread-block").forEach((block) => {
        const imgs = block.querySelectorAll(".ex-spread-img");
        if (imgs[0]) {
          gsap.fromTo(
            imgs[0],
            { y: 44, opacity: 0.2 },
            {
              y: -16,
              opacity: 1,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: block,
                start: "top 94%",
                end: "bottom 40%",
                scrub: true,
              },
            }
          );
        }
        if (imgs[1]) {
          gsap.fromTo(
            imgs[1],
            { y: 76, opacity: 0.2 },
            {
              y: -36,
              opacity: 1,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: block,
                start: "top 94%",
                end: "bottom 40%",
                scrub: true,
              },
            }
          );
        }
      });
    }, rootRef);

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 160);

    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
  }, []);

  if (!item) return null;
  const activeChapter = COMMIT_CHAPTERS[activeIndex];

  return (
    <section
      ref={rootRef}
      className="max-w-[1380px] mx-auto px-[5vw] pt-4 pb-28 space-y-24"
    >
      {/* 1. Stark edge-to-edge company banner & ledger metadata */}
      <div>
        <div className="ex-rule h-px w-full bg-white/18" />

        <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff6a13] mb-3">
              01 / {item.label}
            </p>
            <h2 className="ex-company-banner font-anton uppercase text-[clamp(3.6rem,9.5vw,8.4rem)] leading-[0.86] tracking-[-0.02em] text-[#f3f1e9] will-change-transform">
              {item.company}
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-2 lg:text-right pb-1">
            <p className="text-xl sm:text-2xl font-semibold text-white">
              {item.role}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/55">
              {item.period}
            </p>
          </div>
        </div>

        <div className="ex-rule h-px w-full bg-white/18" />
      </div>

      {/* 2. Interactive Git-Commit Dossier */}
      <div className="ex-ledger grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 mb-5">
            Commit History — Select to inspect
          </p>

          <div className="border-t border-white/15">
            {COMMIT_CHAPTERS.map((chapter, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={chapter.index}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="ex-ledger-row w-full text-left py-6 border-b border-white/12 flex items-baseline gap-5 group cursor-pointer transition-colors"
                >
                  <span
                    className={`font-mono text-xs shrink-0 transition-colors ${
                      isSelected ? "text-[#ff6a13]" : "text-white/35"
                    }`}
                  >
                    {chapter.index}
                  </span>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-lg sm:text-xl font-semibold transition-colors ${
                          isSelected
                            ? "text-[#f3f1e9]"
                            : "text-white/55 group-hover:text-white/90"
                        }`}
                      >
                        {chapter.title}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 transition-all ${
                          isSelected
                            ? "bg-[#ff6a13] scale-100"
                            : "bg-white/20 scale-75"
                        }`}
                      />
                    </div>
                    <p className="font-mono text-[11px] text-white/40 truncate">
                      {chapter.branch}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="ex-detail-pane lg:col-span-6 lg:sticky lg:top-28 border-l-2 border-[#ff6a13] pl-6 sm:pl-10 py-2 space-y-6 will-change-transform">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span className="text-[#ff6a13]">{activeChapter.branch}</span>
            <span className="text-white/45">{activeChapter.index} / 04</span>
          </div>

          <h3 className="font-anton uppercase text-[clamp(2rem,3.6vw,3.1rem)] leading-[0.98] text-[#f3f1e9]">
            {activeChapter.title}
          </h3>

          <p className="text-[17px] sm:text-[19px] leading-[1.68] text-white/85 max-w-[44ch]">
            {activeChapter.detail}
          </p>

          <p className="pt-4 border-t border-white/12 font-mono text-xs text-white/55">
            {activeChapter.tools}
          </p>
        </div>
      </div>

      {/* 3. Multi-Spread Before & After Gallery */}
      <div className="space-y-20">
        <div className="ex-spread-heading flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-6 will-change-transform">
          <h2 className="font-anton uppercase text-[clamp(2.4rem,4.8vw,4.4rem)] leading-[0.92] text-[#f3f1e9]">
            Before &amp; After
          </h2>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/45">
            {REDESIGN_SPREADS.length} Comparison Spreads
          </p>
        </div>

        {REDESIGN_SPREADS.map((spread) => (
          <div
            key={spread.id}
            className="ex-spread-block space-y-8 border-b border-white/10 pb-16 last:border-b-0 last:pb-0"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff6a13]">
                  Spread {spread.number}
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#f3f1e9]">
                  {spread.title}
                </h3>
              </div>
              <p className="text-sm text-white/55 max-w-[44ch] md:text-right">
                {spread.caption}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
              <figure className="ex-spread-img space-y-3 will-change-transform">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
                  <span>{spread.number}.A — Before</span>
                  <span>Original</span>
                </div>
                {spread.beforeImage ? (
                  <div className="overflow-hidden border border-white/15 bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={spread.beforeImage}
                      alt={`${spread.title} before redesign`}
                      className="w-full h-auto block object-cover object-top"
                      decoding="async"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/9] border border-dashed border-white/20 bg-white/[0.02] flex flex-col items-center justify-center p-6 text-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                      Before Screenshot Slot
                    </span>
                    <span className="text-xs text-white/35 max-w-xs">
                      Add your image and set <code className="text-white/60">beforeImage</code> in ExperienceDeepDive.tsx
                    </span>
                  </div>
                )}
              </figure>

              <figure className="ex-spread-img space-y-3 lg:mt-12 will-change-transform">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#ff6a13]">
                  <span>{spread.number}.B — After</span>
                  <span>Redesigned</span>
                </div>
                {spread.afterImage ? (
                  <div className="overflow-hidden border border-[#ff6a13]/50 bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={spread.afterImage}
                      alt={`${spread.title} after redesign`}
                      className="w-full h-auto block object-cover object-top"
                      decoding="async"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/9] border border-dashed border-[#ff6a13]/35 bg-[#ff6a13]/[0.03] flex flex-col items-center justify-center p-6 text-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff6a13]/80">
                      After Screenshot Slot
                    </span>
                    <span className="text-xs text-white/40 max-w-xs">
                      Add your image and set <code className="text-[#ff6a13]/75">afterImage</code> in ExperienceDeepDive.tsx
                    </span>
                  </div>
                )}
              </figure>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
