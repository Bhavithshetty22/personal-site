"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import type { ProjectItem } from "@/data/portfolio";

export interface RouteTransitionMeta {
  href: string;
  branch: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  color: string;
}

interface TransitionContextValue {
  navigateToProject: (project: ProjectItem) => void;
  navigateToRoute: (meta: RouteTransitionMeta) => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function useProjectTransition() {
  return useContext(TransitionContext);
}

/** Lookup metadata for standard navbar routes */
export const ROUTE_TRANSITION_META: Record<string, RouteTransitionMeta> = {
  "/about": {
    href: "/about",
    branch: "commit/readme",
    indexLabel: "01 / 04",
    title: "About",
    subtitle: "Who I am & education",
    color: "#233044",
  },
  "/work": {
    href: "/work",
    branch: "feat/selected-work",
    indexLabel: "02 / 04",
    title: "Work",
    subtitle: "Selected case studies",
    color: "#173a38",
  },
  "/skills": {
    href: "/skills",
    branch: "chore/dependencies",
    indexLabel: "03 / 04",
    title: "Skills",
    subtitle: "Languages, frameworks & tools",
    color: "#173a38",
  },
  "/experience": {
    href: "/experience",
    branch: "log/sociallords",
    indexLabel: "04 / 04",
    title: "Experience",
    subtitle: "Full Stack Development Intern",
    color: "#47302a",
  },
};

const BLADE_COUNT = 5;

/**
 * Editorial 5-blade vertical shutter transition with oversized ghost index
 * and corner-anchored git metadata — built imperatively with GSAP refs so
 * zero React re-renders happen mid-flight. Pure compositor transforms (60fps).
 */
export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const stageRef = useRef<HTMLDivElement>(null);
  const bladesRef = useRef<(HTMLDivElement | null)[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);
  const ghostNumRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const branchRef = useRef<HTMLSpanElement>(null);
  const indexRef = useRef<HTMLSpanElement>(null);
  const categoryRef = useRef<HTMLSpanElement>(null);
  const accentLineRef = useRef<HTMLDivElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);

  const busyRef = useRef(false);
  const targetRef = useRef<string | null>(null);
  const coverDoneRef = useRef(false);
  const routeReadyRef = useRef(false);
  const safetyTimerRef = useRef<number | null>(null);

  const clearSafety = () => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  };

  const playReveal = useCallback(() => {
    const stage = stageRef.current;
    const blades = bladesRef.current.filter(Boolean) as HTMLDivElement[];
    const content = contentRef.current;
    if (!stage || blades.length === 0 || !content) {
      busyRef.current = false;
      targetRef.current = null;
      return;
    }

    clearSafety();
    gsap.killTweensOf([
      ...blades,
      content,
      titleRef.current,
      ghostNumRef.current,
      accentLineRef.current,
      topLineRef.current,
    ]);

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(stage, { display: "none" });
        gsap.set(blades, { yPercent: 101 });
        busyRef.current = false;
        targetRef.current = null;
        coverDoneRef.current = false;
        routeReadyRef.current = false;
      },
    });

    tl.to(
      titleRef.current,
      {
        yPercent: -115,
        duration: 0.34,
        ease: "power3.in",
        force3D: true,
      },
      0
    )
      .to(
        [ghostNumRef.current, content],
        {
          opacity: 0,
          duration: 0.24,
          ease: "power2.in",
        },
        0.04
      )
      .to(
        blades,
        {
          yPercent: -101,
          duration: 0.58,
          stagger: { amount: 0.2, from: "end" },
          ease: "expo.inOut",
          force3D: true,
        },
        0.12
      );
  }, []);

  useEffect(() => {
    if (!targetRef.current) return;
    if (pathname === targetRef.current) {
      routeReadyRef.current = true;
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

      if (coverDoneRef.current) {
        const raf = requestAnimationFrame(() => {
          window.setTimeout(playReveal, 160);
        });
        return () => cancelAnimationFrame(raf);
      }
    }
  }, [pathname, playReveal]);

  const navigateToRoute = useCallback(
    (meta: RouteTransitionMeta) => {
      if (pathname === meta.href) return;

      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        router.push(meta.href);
        return;
      }

      if (busyRef.current) return;
      busyRef.current = true;
      targetRef.current = meta.href;
      coverDoneRef.current = false;
      routeReadyRef.current = false;

      router.prefetch(meta.href);

      const stage = stageRef.current;
      const blades = bladesRef.current.filter(Boolean) as HTMLDivElement[];
      const content = contentRef.current;

      if (!stage || blades.length === 0 || !content) {
        router.push(meta.href);
        return;
      }

      blades.forEach((blade) => {
        blade.style.backgroundColor = "#0a0a0b";
        blade.style.borderTop = `2px solid ${meta.color}`;
      });
      if (ghostNumRef.current) {
        ghostNumRef.current.textContent = meta.indexLabel.split(" ")[0] || "01";
      }
      if (titleRef.current) titleRef.current.textContent = meta.title;
      if (branchRef.current) branchRef.current.textContent = meta.branch;
      if (indexRef.current) indexRef.current.textContent = meta.indexLabel;
      if (categoryRef.current) categoryRef.current.textContent = meta.subtitle;

      gsap.killTweensOf([
        ...blades,
        content,
        titleRef.current,
        ghostNumRef.current,
        accentLineRef.current,
        topLineRef.current,
      ]);

      gsap.set(stage, { display: "block" });
      gsap.set(blades, { yPercent: 101, force3D: true });
      gsap.set(content, { opacity: 1 });
      gsap.set(titleRef.current, { yPercent: 115, force3D: true });
      gsap.set(ghostNumRef.current, { opacity: 0, scale: 1.08, force3D: true });
      gsap.set([topLineRef.current, accentLineRef.current], {
        scaleX: 0,
        transformOrigin: "left center",
        force3D: true,
      });

      const tl = gsap.timeline();

      tl.to(blades, {
        yPercent: 0,
        duration: 0.56,
        stagger: { amount: 0.18, from: "start" },
        ease: "expo.inOut",
        force3D: true,
      })
        .to(
          ghostNumRef.current,
          {
            opacity: 0.08,
            scale: 1,
            duration: 0.5,
            ease: "power3.out",
            force3D: true,
          },
          0.32
        )
        .to(
          titleRef.current,
          {
            yPercent: 0,
            duration: 0.5,
            ease: "power4.out",
            force3D: true,
          },
          0.36
        )
        .to(
          topLineRef.current,
          {
            scaleX: 1,
            duration: 0.48,
            ease: "power3.inOut",
            force3D: true,
          },
          0.34
        )
        .to(
          accentLineRef.current,
          {
            scaleX: 1,
            duration: 0.52,
            ease: "power3.inOut",
            force3D: true,
          },
          0.4
        )
        .add(() => {
          coverDoneRef.current = true;
          router.push(meta.href);

          if (routeReadyRef.current) {
            window.setTimeout(playReveal, 140);
          } else {
            clearSafety();
            safetyTimerRef.current = window.setTimeout(playReveal, 2400);
          }
        });
    },
    [pathname, router, playReveal]
  );

  const navigateToProject = useCallback(
    (project: ProjectItem) => {
      navigateToRoute({
        href: `/work/${project.id}`,
        branch: `feat/${project.id}`,
        indexLabel: `${project.number} — 04`,
        title: project.title,
        subtitle: project.category,
        color: project.color,
      });
    },
    [navigateToRoute]
  );

  useEffect(() => {
    return () => clearSafety();
  }, []);

  return (
    <TransitionContext.Provider value={{ navigateToProject, navigateToRoute }}>
      {children}

      {/* Full-viewport 5-blade shutter stage */}
      <div
        ref={stageRef}
        aria-hidden="true"
        style={{ display: "none" }}
        className="fixed inset-0 z-[120] pointer-events-none select-none overflow-hidden"
      >
        <div className="absolute inset-0 grid grid-cols-5">
          {Array.from({ length: BLADE_COUNT }).map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                bladesRef.current[i] = el;
              }}
              className="h-full w-full bg-[#0a0a0b] border-r border-white/[0.06] last:border-r-0 will-change-transform"
            />
          ))}
        </div>

        <div
          ref={contentRef}
          className="absolute inset-0 flex flex-col justify-between px-[5vw] py-8 sm:py-10 text-[#f3f1e9]"
        >
          <div>
            <div className="flex items-center justify-between font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em]">
              <span className="inline-flex items-center gap-2.5 text-white/75">
                <span className="w-2 h-2 rounded-full bg-[#ff6a13]" />
                <span ref={branchRef} className="text-[#f3f1e9]">
                  feat/work
                </span>
              </span>
              <span ref={indexRef} className="text-white/50 tabular-nums">
                01 — 04
              </span>
            </div>
            <div
              ref={topLineRef}
              className="mt-4 h-px w-full bg-white/15 will-change-transform"
            />
          </div>

          <div className="relative flex items-center justify-center my-auto">
            <span
              ref={ghostNumRef}
              className="font-anton text-[clamp(14rem,42vw,36rem)] leading-none text-[#f3f1e9] opacity-0 absolute select-none pointer-events-none will-change-transform"
            >
              01
            </span>

            <div className="relative z-10 overflow-hidden py-2">
              <span
                ref={titleRef}
                className="block font-anton uppercase text-[clamp(4rem,13vw,11rem)] leading-[0.88] tracking-[-0.02em] text-[#f3f1e9] will-change-transform"
              />
            </div>
          </div>

          <div>
            <div
              ref={accentLineRef}
              className="mb-4 h-[2px] w-full bg-[#ff6a13] will-change-transform"
            />
            <div className="flex items-center justify-between font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em]">
              <span className="text-white/45">Switching branch</span>
              <span ref={categoryRef} className="text-white/80" />
            </div>
          </div>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
