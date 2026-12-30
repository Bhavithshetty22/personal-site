"use client";

import React from "react";
import { PORTFOLIO } from "@/data/portfolio";

export function AboutSection() {
  const words = PORTFOLIO.about.bio.split(" ");

  return (
    <section
      id="about"
      className="relative min-h-screen grid place-items-center overflow-hidden bg-black text-[#f7f7f5] py-[100px]"
      data-m={PORTFOLIO.commits.about}
      aria-label="About Bhavith"
    >
      {/* Giant faded background text moving sideways on scroll */}
      <div className="about-big" aria-hidden="true">
        {PORTFOLIO.about.marquee}
      </div>

      {/* Centered bio that lights up word by word on scroll + orange underlined CTA */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <p id="bio" className="about-bio">
          {words.map((word, idx) => (
            <React.Fragment key={idx}>
              <span className="bio-word inline">{word}</span>
              {idx < words.length - 1 ? " " : ""}
            </React.Fragment>
          ))}
        </p>
        <a href="#contact" className="about-cta bio-word">
          {PORTFOLIO.about.cta}
        </a>
      </div>
    </section>
  );
}
