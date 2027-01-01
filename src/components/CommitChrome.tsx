"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import {
  ROUTE_TRANSITION_META,
  useProjectTransition,
} from "./CommitTransition";

/**
 * Persistent chrome matching reference.html:
 * - Fixed right-side minimal nav (desktop) + compact menu button (mobile)
 * - Fixed left-side git commit rail with orange dot tracking scroll via DOM ref
 * - Fixed bottom-center commit message pill (only re-renders when section changes)
 */
export function CommitChrome() {
  const transition = useProjectTransition();
  const dotRef = useRef<HTMLElement>(null);
  const lastMsgRef = useRef(PORTFOLIO.commits.hero);
  const [commitMsg, setCommitMsg] = useState(PORTFOLIO.commits.hero);
  const [menuOpen, setMenuOpen] = useState(false);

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
      setMenuOpen(false);
      transition.navigateToRoute(meta);
    }
  };

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-m]")
    );
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (dotRef.current) {
        dotRef.current.style.top = `${p * 100}%`;
      }

      let current = PORTFOLIO.commits.hero;
      const mid = window.innerHeight / 2;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top < mid) {
          current = sections[i].dataset.m || current;
        }
      }
      if (current !== lastMsgRef.current) {
        lastMsgRef.current = current;
        setCommitMsg(current);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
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
          <Link
            key={item.href}
            href={item.href}
            onClick={(e) => handleNavClick(e, item.href)}
          >
            {item.label}
          </Link>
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
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => {
                handleNavClick(e, item.href);
                if (!ROUTE_TRANSITION_META[item.href]) setMenuOpen(false);
              }}
              className="font-anton uppercase text-5xl text-[#f7f7f5] hover:text-[#ff6a13] transition"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}

      {/* Left-side git history line & moving orange dot */}
      <div className="git-rail" aria-hidden="true">
        <i ref={dotRef} className="git-dot" style={{ top: "0%" }} />
      </div>

      {/* Bottom-left commit label */}
      <div className="commit-pill" role="status" aria-live="polite">
        {commitMsg}
      </div>
    </>
  );
}
