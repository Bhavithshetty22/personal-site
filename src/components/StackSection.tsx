"use client";

import React from "react";
import { Asterisk } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { TechLogo } from "./TechLogo";

export function StackSection() {
  return (
    <section
      id="skills"
      className="relative bg-[#202020] text-[#f7f7f5] px-6 sm:px-10 py-[120px] min-h-screen flex items-center"
      data-m={PORTFOLIO.commits.skills}
      aria-labelledby="skills-heading"
    >
      {/* Subtle vertical email along left edge matching screenshot */}
      <a
        href={`mailto:${PORTFOLIO.email}`}
        className="hidden lg:block absolute left-9 bottom-20 text-[11px] tracking-[0.06em] text-white/45 hover:text-[#ff6a13] transition"
        style={{ writingMode: "vertical-rl" }}
      >
        {PORTFOLIO.email}
      </a>

      <div className="stack-inner">
        {/* Small asterisk header matching screenshot */}
        <h2
          id="skills-heading"
          className="stack-header flex items-center gap-2.5 text-[12px] font-normal uppercase tracking-[0.14em] text-[#d4d4d0] mb-12"
          style={{
            fontFamily: "var(--font-figtree), Figtree, sans-serif",
            fontSize: "12px",
          }}
        >
          <Asterisk className="w-5 h-5 text-[#d4d4d0]" strokeWidth={2.3} />
          <span>My Stack</span>
        </h2>

        <div id="rows" className="space-y-16">
          {PORTFOLIO.stack.map((group) => (
            <div key={group.title} className="stack-row">
              <h3 className="stack-cat font-anton uppercase text-[#a3a39e] leading-none">
                {group.title}
              </h3>

              <ul>
                {group.items.map((item) => (
                  <li key={item.name} className="stack-item">
                    <span className="stack-logo">
                      <TechLogo name={item.name} accent={group.accent} />
                    </span>
                    <span className="text-[#ededeb]">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
