"use client";

import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { CommitChrome } from "./CommitChrome";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { ProjectsSection } from "./ProjectsSection";
import { StackSection } from "./StackSection";
import { ExperienceSection } from "./ExperienceSection";
import { ContactSection } from "./ContactSection";
import { SmoothCursor } from "./SmoothCursor";

gsap.registerPlugin(ScrollTrigger);

export function PortfolioClient() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
      anchors: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const scrub = (
        trigger: string,
        start = "top top",
        end = "bottom top"
      ) => ({
        trigger,
        start,
        end,
        scrub: 1,
      });

      // Hero entrance animations matching reference.html
      gsap.from(".hero-title span", {
        yPercent: 110,
        stagger: 0.07,
        duration: 1.1,
        ease: "power4.out",
      });

      gsap.from(".hero-photo", {
        clipPath: "inset(50% 50% 50% 50% round 14px)",
        duration: 1.4,
        ease: "expo.inOut",
      });

      // Hero scroll parallax
      gsap.to(".hero-title", {
        y: -180,
        scrollTrigger: scrub("#top"),
      });

      gsap.to(".hero-photo", {
        scale: 0.82,
        y: 120,
        scrollTrigger: scrub("#top"),
      });

      // About sideways marquee text
      gsap.fromTo(
        ".about-big",
        { x: 0 },
        {
          x: () => -window.innerWidth,
          scrollTrigger: scrub("#about", "top bottom", "bottom top"),
        }
      );

      // About word-by-word scroll illumination
      gsap.from("#bio .bio-word", {
        opacity: 0.12,
        stagger: 0.1,
        scrollTrigger: scrub("#about", "top 70%", "center 45%"),
      });

      // Projects sticky card stack scale-down
      const cards = gsap.utils.toArray<HTMLElement>(".project-card");
      cards.slice(0, -1).forEach((card, i) => {
        const nextCard = cards[i + 1];
        if (!nextCard) return;
        gsap.to(card, {
          scale: 1 - (cards.length - 1 - i) * 0.035,
          scrollTrigger: {
            trigger: nextCard,
            start: "top bottom",
            end: "top 25%",
            scrub: 1,
          },
        });
      });

      // Experience monumental editorial reveal (hairlines draw + wordmark slides)
      gsap.fromTo(
        ".exp-rule",
        { scaleX: 0 },
        {
          scaleX: 1,
          stagger: 0.12,
          scrollTrigger: {
            trigger: "#exp",
            start: "top 86%",
            end: "top 54%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        ".exp-monument",
        { xPercent: 8, opacity: 0.15 },
        {
          xPercent: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: "#exp",
            start: "top 86%",
            end: "top 48%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        ".exp-diff-line",
        { x: 24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".exp-showcase",
            start: "top 88%",
            end: "top 64%",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        ".exp-visual",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: ".exp-showcase",
            start: "top 88%",
            end: "top 58%",
            scrub: 0.6,
          },
        }
      );

    });

    // Recalculate trigger offsets after sticky cards settle
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <SmoothCursor />
      <CommitChrome />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <StackSection />
        <ExperienceSection />
      </main>
      <ContactSection />
    </>
  );
}
