"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

/**
 * Persistent chrome matching reference.html:
 * - Fixed right-side minimal nav (desktop) + compact menu button (mobile)
 * - Fixed left-side git commit rail with orange dot tracking scroll
 * - Fixed bottom-left commit message pill
 */
export function CommitChrome() {
  const [dotPercent, setDotPercent] = useState(0);
  const [commitMsg, setCommitMsg] = useState(PORTFOLIO.commits.hero);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setDotPercent(p * 100);

      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-m]")
      );
      let current = PORTFOLIO.commits.hero;
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top < window.innerHeight / 2) {
          current = sec.dataset.m || current;
        }
      }
      setCommitMsg(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      {/* Desktop right-side nav */}
      <nav className="commit-nav" aria-label="Primary navigation">
        {PORTFOLIO.nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      {/* Mobile compact menu button */}
      <button
        type="button"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        className="fixed z-50 right-4 top-4 md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/80 text-white border border-white/25 backdrop-blur-sm cursor-pointer"
      >
        {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile slide-down nav overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden bg-black/95 flex flex-col justify-center items-center gap-6 p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {PORTFOLIO.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="font-anton uppercase text-5xl text-[#f7f7f5] hover:text-[#ff6a13] transition"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}

      {/* Left-side git history line & moving orange dot */}
      <div className="git-rail" aria-hidden="true">
        <i className="git-dot" style={{ top: `${dotPercent}%` }} />
      </div>

      {/* Bottom-left commit label */}
      <div className="commit-pill" role="status" aria-live="polite">
        {commitMsg}
      </div>
    </>
  );
}
