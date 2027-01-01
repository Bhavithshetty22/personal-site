"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { type ProjectItem } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";
import { ContactSection } from "./ContactSection";
import { SmoothCursor } from "./SmoothCursor";
import {
  ROUTE_TRANSITION_META,
  useProjectTransition,
} from "./CommitTransition";

gsap.registerPlugin(ScrollTrigger);

interface ProjectCaseStudyProps {
  project: ProjectItem;
  nextProject: ProjectItem;
}

export function ProjectCaseStudy({
  project,
  nextProject,
}: ProjectCaseStudyProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const transition = useProjectTransition();
  const visitHref = project.liveUrl || project.githubUrl || null;
  const visitLabel = project.liveUrl ? "Visit website" : "View repository";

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

    // Single smooth scroll owner: Lenis drives inertia cleanly.
    // ScrollTrigger uses `scrub: true` (1:1 lock) so there is zero double-smoothing jitter.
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
      // 1. Pure GPU-composited ambient gradient drift (no live CSS blur filter repaints)
      gsap.to(".cs-hero-aura-main", {
        xPercent: 6,
        yPercent: -4,
        scale: 1.08,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        force3D: true,
      });

      gsap.to(".cs-hero-aura-orb", {
        xPercent: 14,
        yPercent: 10,
        scale: 1.12,
        opacity: 0.72,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        force3D: true,
      });

      // 2. Hero entrance choreography
      const heroTl = gsap.timeline({ defaults: { ease: "power4.out", force3D: true } });
      heroTl
        .from(".cs-back-link", { y: 16, opacity: 0, duration: 0.6 })
        .from(".cs-title-text", { yPercent: 100, opacity: 0, duration: 0.85 }, "-=0.45")
        .from(
          ".cs-hero-box",
          { y: 40, opacity: 0, scale: 0.985, duration: 0.85, ease: "power3.out" },
          "-=0.55"
        )
        .from(
          ".cs-hero-desktop",
          { y: 44, opacity: 0, rotation: -2.8, duration: 0.9, ease: "power3.out" },
          "-=0.6"
        )
        .from(
          ".cs-hero-mobile",
          { y: 64, opacity: 0, rotation: 4, duration: 0.9, ease: "power3.out" },
          "-=0.7"
        );

      // 3. Hero mockup scroll parallax (1:1 with Lenis = silky 60fps)
      gsap.to(".cs-hero-desktop", {
        y: -42,
        rotation: 0.4,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: ".cs-hero-box",
          start: "top 80%",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".cs-hero-mobile", {
        y: -86,
        rotation: -0.4,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: ".cs-hero-box",
          start: "top 80%",
          end: "bottom top",
          scrub: true,
        },
      });

      // 4. Meta strip reveal
      gsap.from(".cs-meta-item", {
        y: 22,
        opacity: 0,
        stagger: 0.08,
        duration: 0.65,
        ease: "power3.out",
        force3D: true,
        scrollTrigger: {
          trigger: ".cs-meta-strip",
          start: "top 90%",
          once: true,
        },
      });

      // 5. Giant faded tagline horizontal drift
      gsap.fromTo(
        ".cs-tagline",
        { xPercent: -3, opacity: 0.16 },
        {
          xPercent: 3,
          opacity: 0.3,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: ".cs-tagline",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // 6. Editorial paragraphs reveal (once: true prevents re-trigger churn)
      gsap.utils.toArray<HTMLElement>(".cs-copy-block").forEach((block) => {
        gsap.from(block.querySelectorAll("p"), {
          y: 28,
          opacity: 0,
          stagger: 0.12,
          duration: 0.75,
          ease: "power3.out",
          force3D: true,
          scrollTrigger: {
            trigger: block,
            start: "top 84%",
            once: true,
          },
        });
      });

      // 7. Full-page 3-slice mockup parallax (compositor-only translate3d)
      gsap.fromTo(
        ".cs-gallery-col-0",
        { y: 36 },
        {
          y: -32,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: ".cs-gallery-wrap",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ".cs-gallery-col-1",
        { y: 68 },
        {
          y: -58,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: ".cs-gallery-wrap",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ".cs-gallery-col-2",
        { y: 20 },
        {
          y: -22,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: ".cs-gallery-wrap",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // 8. Next project card reveal & preview glide
      gsap.from(".cs-next-card", {
        y: 44,
        opacity: 0,
        scale: 0.975,
        duration: 0.8,
        ease: "power3.out",
        force3D: true,
        scrollTrigger: {
          trigger: ".cs-next-card",
          start: "top 90%",
          once: true,
        },
      });

      gsap.fromTo(
        ".cs-next-preview",
        { y: 24, rotation: 2.5 },
        {
          y: -16,
          rotation: 0.5,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: ".cs-next-card",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, pageRef);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 160);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [project.id]);

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[#101011] text-[#f3f1e9] overflow-x-clip"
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
              className="hidden sm:flex items-center gap-8 text-[14px] font-medium text-white/90"
              aria-label="Primary navigation"
            >
              <Link
                href="/about"
                onClick={(e) => handleNavClick(e, "/about")}
                className="hover:text-white transition-colors"
              >
                About
              </Link>
              <Link
                href="/work"
                onClick={(e) => handleNavClick(e, "/work")}
                className="text-white border-b border-white pb-0.5"
              >
                Work
              </Link>
              <Link
                href="/skills"
                onClick={(e) => handleNavClick(e, "/skills")}
                className="hover:text-white transition-colors"
              >
                Skills
              </Link>
              <Link
                href="/experience"
                onClick={(e) => handleNavClick(e, "/experience")}
                className="hover:text-white transition-colors"
              >
                Experience
              </Link>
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

      {/* Zero-blur-cost GPU-composited living gradient backdrop */}
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[620px] overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="cs-hero-aura-main absolute -inset-x-[15%] -top-24 h-[680px] will-change-transform"
            style={{
              background: `
                radial-gradient(ellipse 38% 72% at 24% 22%, ${project.color} 0%, transparent 72%),
                radial-gradient(ellipse 28% 82% at 62% 10%, rgba(205,220,245,0.22) 0%, transparent 68%),
                radial-gradient(ellipse 36% 78% at 84% 28%, ${project.color} 0%, transparent 74%),
                linear-gradient(112deg, transparent 15%, rgba(255,255,255,0.06) 28%, transparent 40%, ${project.color} 55%, transparent 72%)
              `,
            }}
          />

          <div
            className="cs-hero-aura-orb absolute -top-16 left-[18%] w-[54vw] h-[440px] rounded-full opacity-45 will-change-transform"
            style={{
              background: `radial-gradient(circle, rgba(255,106,19,0.22) 0%, ${project.color} 42%, transparent 72%)`,
            }}
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(16,16,17,0.22) 0%, rgba(16,16,17,0.12) 38%, rgba(16,16,17,0.85) 78%, #101011 100%)",
            }}
          />
        </div>

        <main id="top" className="relative z-10 max-w-[1380px] mx-auto px-[5vw]">
          {/* Back link + giant condensed title */}
          <div className="pt-[176px] sm:pt-[196px] pb-10 sm:pb-12">
            <Link
              href="/work"
              onClick={(e) => handleNavClick(e, "/work")}
              className="cs-back-link inline-flex items-center gap-2 text-[14px] font-medium text-white/90 hover:text-[#ff6a13] transition-colors group mb-5"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#ff6a13] transition-transform group-hover:-translate-x-1" />
              <span className="border-b border-white/70 pb-[1px] group-hover:border-[#ff6a13]">
                All work
              </span>
            </Link>

            <div className="overflow-hidden">
              <h1 className="cs-title-text font-anton uppercase text-[clamp(4.2rem,12.5vw,11.2rem)] leading-[0.88] tracking-[-0.015em] text-[#f3f1e9]">
                {project.title}
              </h1>
            </div>
          </div>

          {/* Hero Showcase Box with scroll-parallaxed tilted desktop + mobile mockups */}
          <div
            className="cs-hero-box rounded-[18px] px-6 sm:px-14 md:px-20 pt-14 sm:pt-20 md:pt-24 pb-10 sm:pb-14 overflow-hidden"
            style={{ backgroundColor: project.color }}
          >
            <div className="relative max-w-[960px] mx-auto flex items-end justify-center gap-4 sm:gap-6">
              {/* Tilted Desktop Mockup */}
              <div
                className="cs-hero-desktop relative w-full md:w-[82%] rounded-[10px] overflow-hidden shadow-[0_32px_68px_-20px_rgba(0,0,0,0.82)] border border-black/20 bg-[#111214] will-change-transform"
                style={{ transform: "rotate(-1.2deg)" }}
              >
                {project.hasImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    decoding="async"
                    className="w-full h-auto max-h-[540px] object-cover object-top block"
                  />
                ) : (
                  <div className="aspect-[16/10] w-full">
                    <ProjectVisual project={project} />
                  </div>
                )}
              </div>

              {/* Overlapping Tilted Mobile Mockup */}
              {project.mobileImage && (
                <div
                  className="cs-hero-mobile hidden sm:block shrink-0 w-[20%] max-w-[190px] -ml-14 md:-ml-20 mb-0 rounded-[14px] overflow-hidden shadow-[0_28px_60px_-14px_rgba(0,0,0,0.88)] border border-white/15 bg-[#111214] z-10 will-change-transform"
                  style={{ transform: "rotate(2deg) translateY(18px)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.mobileImage}
                    alt={`${project.title} mobile view`}
                    decoding="async"
                    className="w-full h-auto aspect-[9/18] object-cover object-top block"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Meta strip: Role / Built with / Visit button */}
          <div className="cs-meta-strip py-10 border-b border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-start gap-8 sm:gap-20">
              <div className="cs-meta-item space-y-1.5">
                <p className="text-xs text-white/50">Role</p>
                <p className="text-base sm:text-lg font-semibold text-white border-b border-white/40 pb-0.5 inline-block">
                  {project.category}
                </p>
              </div>

              <div className="cs-meta-item space-y-1.5">
                <p className="text-xs text-white/50">Built with</p>
                <p className="text-base sm:text-lg font-semibold text-white">
                  {project.stack.join(", ")}
                </p>
              </div>
            </div>

            <div className="cs-meta-item">
              {visitHref ? (
                <a
                  href={visitHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#f7f7f5] text-[#111] text-sm font-semibold hover:bg-[#ff6a13] hover:text-black transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-[#ff6a13]" />
                  {visitLabel}
                </a>
              ) : (
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#f7f7f5] text-[#111] text-sm font-semibold hover:bg-[#ff6a13] hover:text-black transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-[#ff6a13]" />
                  Ask about this project
                </Link>
              )}
            </div>
          </div>

          {/* Oversized faded subtitle statement drifting sideways on scroll */}
          <div className="pt-14 sm:pt-20 pb-8 overflow-hidden">
            <p className="cs-tagline font-anton uppercase text-[clamp(2.8rem,8.2vw,7.4rem)] leading-[0.92] tracking-[-0.015em] text-white/25 max-w-[14ch] will-change-transform">
              {project.tagline}
            </p>
          </div>

          {/* WHAT IT IS — sticky heading follows scroll until section end */}
          <section className="py-16 sm:py-24 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            <div className="md:col-span-5 md:sticky md:top-28">
              <h2 className="font-anton uppercase text-[clamp(2.4rem,4.5vw,4rem)] leading-[0.95] text-[#f3f1e9]">
                What it is
              </h2>
            </div>

            <div className="cs-copy-block md:col-span-7 space-y-6 text-[16px] sm:text-[18px] leading-[1.7] text-white/85 max-w-[56ch]">
              {project.whatItIs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Full-page 3-slice mockup with staggered GSAP parallax */}
          <section className="py-8">
            <div
              className="cs-gallery-wrap rounded-[20px] px-6 sm:px-10 md:px-14 py-14 sm:py-20 md:py-24 border border-white/10 overflow-hidden"
              style={{ backgroundColor: project.color }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7 items-center">
                {[
                  { label: "Top", pos: "center 0%", cls: "cs-gallery-col-0" },
                  { label: "Middle", pos: "center 50%", cls: "cs-gallery-col-1" },
                  { label: "Bottom", pos: "center 100%", cls: "cs-gallery-col-2" },
                ].map((slice) => (
                  <div
                    key={slice.label}
                    className={`${slice.cls} aspect-[3/4] w-full rounded-[12px] overflow-hidden bg-[#111] shadow-[0_24px_56px_-18px_rgba(0,0,0,0.68)] border border-black/15 will-change-transform`}
                  >
                    {project.fullPageImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.fullPageImage}
                        alt={`${project.title} full page — ${slice.label} section`}
                        decoding="async"
                        className="w-full h-full object-cover block"
                        style={{ objectPosition: slice.pos }}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#121417]">
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 mb-2">
                          {slice.label} View
                        </span>
                        <span className="font-anton uppercase text-3xl text-white/80">
                          {project.title}
                        </span>
                        <span className="text-xs text-white/40 mt-3">
                          Add full-page screenshot in portfolio.ts
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            {project.galleryCaption && (
              <p className="mt-4 text-sm text-white/55">
                {project.galleryCaption}
              </p>
            )}
          </section>

          {/* HOW I BUILT IT — sticky heading follows scroll until section end */}
          <section className="py-16 sm:py-24 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            <div className="md:col-span-5 md:sticky md:top-28">
              <h2 className="font-anton uppercase text-[clamp(2.4rem,4.5vw,4rem)] leading-[0.95] text-[#f3f1e9]">
                How I built it
              </h2>
            </div>

            <div className="cs-copy-block md:col-span-7 space-y-6 text-[16px] sm:text-[18px] leading-[1.7] text-white/85 max-w-[56ch]">
              {project.howIBuiltIt.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Next Project Card */}
          <section className="pb-24">
            <Link
              href={`/work/${nextProject.id}`}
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
                  transition.navigateToProject(nextProject);
                }
              }}
              className="cs-next-card group relative block rounded-[22px] overflow-hidden border border-white/10 p-8 sm:p-12 md:p-14 transition-transform duration-300 hover:-translate-y-1"
              style={{ backgroundColor: nextProject.color }}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 space-y-6">
                  <p className="text-sm font-medium text-white/80">
                    Next project
                  </p>
                  <h3 className="font-anton uppercase text-[clamp(3rem,7vw,6.2rem)] leading-[0.9] text-[#f7f7f5]">
                    {nextProject.title}
                  </h3>
                  <div className="pt-4">
                    <ArrowRight
                      className="w-8 h-8 text-white transition-transform duration-300 group-hover:translate-x-2"
                      strokeWidth={2}
                    />
                  </div>
                </div>

                <div className="md:col-span-6 h-[220px] sm:h-[260px]">
                  <div className="cs-next-preview w-full h-full rounded-[14px] overflow-hidden border border-black/15 shadow-[0_26px_54px_-18px_rgba(0,0,0,0.72)] bg-[#111214] will-change-transform">
                    {nextProject.hasImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={nextProject.image}
                        alt={nextProject.imageAlt}
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                        <span className="font-anton uppercase text-4xl text-white/90">
                          {nextProject.title}
                        </span>
                        <span className="text-xs text-white/55 mt-2">
                          {nextProject.stack.join(" • ")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          </section>
        </main>
      </div>

      {/* Exact same footer as the main page */}
      <ContactSection homePrefix="/" />
    </div>
  );
}
