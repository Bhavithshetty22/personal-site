"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STACK_ROWS = [
  {
    category: "FRONTEND",
    items: [
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "TypeScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "GSAP",
        icon: "https://cdn.cdnlogo.com/logos/g/59/gsap-greensock.svg",
      },
      {
        name: "Framer Motion",
        icon: "https://cdn.worldvectorlogo.com/logos/framer-motion.svg",
      },
      {
        name: "Bootstrap",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      },
    ],
  },
  {
    category: "BACKEND",
    items: [
      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      },
      {
        name: "FastAPI",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
      },
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
    ],
  },
  {
    category: "DATABASE",
    items: [
      {
        name: "MySQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "PostgreSQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "MongoDB",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "Prisma",
        icon: "https://cdn.worldvectorlogo.com/logos/prisma-3.svg",
      },
    ],
  },
  {
    category: "TOOLS",
    items: [
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        name: "AWS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
      },
    ],
  },
];

/**
 * Clean, effortless-to-scan MY STACK layout matching the main page,
 * driven by smooth scroll-scrubbed GSAP animations (`scrub: true`, GPU-only).
 */
export function SkillsShowcase() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".sp-stack-row").forEach((row) => {
        const rule = row.querySelector(".sp-stack-rule");
        const cat = row.querySelector(".sp-stack-cat");
        const items = row.querySelectorAll(".sp-stack-item");

        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: row,
                start: "top 96%",
                end: "top 68%",
                scrub: true,
              },
            }
          );
        }

        if (cat) {
          gsap.fromTo(
            cat,
            { x: -34, opacity: 0.15 },
            {
              x: 0,
              opacity: 1,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: row,
                start: "top 94%",
                end: "top 62%",
                scrub: true,
              },
            }
          );
        }

        gsap.fromTo(
          items,
          { x: 42, y: 18, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: row,
              start: "top 94%",
              end: "top 58%",
              scrub: true,
            },
          }
        );
      });
    }, rootRef);

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 160);

    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="max-w-[1380px] mx-auto px-[5vw] pt-8 pb-32 overflow-x-clip"
      aria-label="Technical stack"
    >
      <div className="border-t border-white/15">
        {STACK_ROWS.map((group) => (
          <div
            key={group.category}
            className="sp-stack-row relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 py-14 sm:py-20 items-start"
          >
            <div className="md:col-span-5">
              <h2 className="sp-stack-cat font-anton uppercase text-[clamp(2.4rem,4.8vw,4.2rem)] leading-none text-[#e8e6df] will-change-transform">
                {group.category}
              </h2>
            </div>

            <div className="md:col-span-7 flex flex-wrap gap-x-10 gap-y-7 items-center">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="sp-stack-item group flex items-center gap-3.5 will-change-transform"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.icon}
                    alt={item.name}
                    width={36}
                    height={36}
                    decoding="async"
                    className={`w-9 h-9 object-contain transition-transform duration-200 group-hover:scale-110 ${
                      item.name === "Next.js" || item.name === "Express.js"
                        ? "invert brightness-200"
                        : ""
                    }`}
                  />
                  <span className="text-[1.2rem] sm:text-[1.35rem] text-white/90 group-hover:text-[#ff6a13] transition-colors">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom hairline rule drawn across on scroll */}
            <div
              className="sp-stack-rule absolute bottom-0 left-0 right-0 h-px bg-white/15 will-change-transform"
              style={{ transformOrigin: "left center" }}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
