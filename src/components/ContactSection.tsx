"use client";

import React, { useMemo } from "react";
import { ArrowDownToLine, ArrowUp, Github } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

const BITMAP_FONT: Record<string, string> = {
  H: "101101111101101",
  I: "111010010010111",
  R: "110101110101101",
  E: "111100110100111",
  M: "101111111101101",
  " ": "000000000000000",
};

const HEATMAP_WORD = " HIRE ME";

export function ContactSection() {
  const cells = useMemo(() => {
    const out: boolean[] = [];
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 29; x++) {
        const char = BITMAP_FONT[HEATMAP_WORD[Math.floor((x + 3) / 4)] || " "];
        const cx = (x + 3) % 4;
        const on =
          y > 0 &&
          y < 6 &&
          cx < 3 &&
          Boolean(char && char[(y - 1) * 3 + cx] === "1");
        out.push(on);
      }
    }
    return out;
  }, []);

  const connectItems = [
    {
      label: "GitHub",
      href: PORTFOLIO.links.github || undefined,
      note: "Add GitHub URL",
    },
    {
      label: "LinkedIn",
      href: PORTFOLIO.links.linkedin || undefined,
      note: "Add LinkedIn URL",
    },
    {
      label: "Email",
      href: `mailto:${PORTFOLIO.email}`,
    },
    {
      label: "Resume",
      href: PORTFOLIO.links.resume,
      download: true,
    },
  ];

  return (
    <footer
      id="contact"
      className="contact-section relative bg-black text-[#f7f7f5] overflow-hidden border-t border-white/10"
      data-m={PORTFOLIO.commits.contact}
      aria-labelledby="contact-heading"
    >
      {/* Subtle left-half dot grid matching uploaded footer screenshot */}
      <div className="contact-dot-grid" aria-hidden="true" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-[5vw] pt-20 pb-12">
        {/* Top 2-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-start">
          {/* Left column */}
          <div className="lg:col-span-6 space-y-7">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] border border-white/12 text-[10px] uppercase tracking-[0.18em] text-white/75">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff6a13]" />
              Based in {PORTFOLIO.location}
            </span>

            <div className="space-y-3">
              <h2
                id="contact-heading"
                className="font-figtree font-semibold tracking-[-0.04em] leading-[1.02] text-white"
                style={{
                  fontFamily: "var(--font-figtree), Figtree, sans-serif",
                  textTransform: "none",
                  fontSize: "clamp(2.6rem, 5.2vw, 4.75rem)",
                  maxWidth: "10.5em",
                }}
              >
                {PORTFOLIO.contact.heading}
              </h2>
              <p className="text-[16px] text-white/60 max-w-md">
                {PORTFOLIO.contact.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href={`mailto:${PORTFOLIO.email}`}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#f7f7f5] text-[#111] font-semibold text-sm hover:bg-[#ff6a13] hover:text-black transition-colors break-all"
              >
                <span className="w-2 h-2 rounded-full bg-[#ff6a13] shrink-0" />
                {PORTFOLIO.email}
              </a>

              <a
                href={PORTFOLIO.links.resume}
                download
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 border-b border-white/40 pb-0.5 hover:text-[#ff6a13] hover:border-[#ff6a13] transition-colors"
              >
                <span>Resume</span>
                <ArrowDownToLine className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right column: Links + HIRE ME heatmap */}
          <div className="lg:col-span-6 space-y-12">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/40">
                  01 / Navigation
                </p>
                <ul className="space-y-2.5 text-[15px] font-medium">
                  {PORTFOLIO.nav.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="text-white/85 hover:text-[#ff6a13] transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/40">
                  02 / Connect
                </p>
                <ul className="space-y-2.5 text-[15px] font-medium">
                  {connectItems.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          download={item.download || undefined}
                          target={
                            item.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            item.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="text-white/85 hover:text-[#ff6a13] transition-colors"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <span
                          className="text-white/40 cursor-default"
                          title={item.note}
                        >
                          {item.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* GitHub-style pixel heatmap spelling HIRE ME */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs text-white/75">
                <span className="inline-flex items-center gap-2 font-semibold">
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </span>
                <span className="text-[11px] text-white/45 font-mono">
                  HIRE ME
                </span>
              </div>

              <div
                id="heat"
                className="contact-heat"
                role="img"
                aria-label="Pixel heatmap spelling HIRE ME"
              >
                {cells.map((on, idx) => (
                  <i key={idx} className={on ? "on" : undefined} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Hairline bottom bar */}
        <div className="mt-16 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
          <span>© 2027 {PORTFOLIO.displayName}. All rights reserved.</span>
          <a
            href="#top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/25 text-white/85 hover:border-[#ff6a13] hover:text-[#ff6a13] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Giant halftone BHAVITH wordmark */}
      <div className="contact-halftone" aria-hidden="true">
        {PORTFOLIO.name}
      </div>
    </footer>
  );
}
