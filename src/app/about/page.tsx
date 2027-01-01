import type { Metadata } from "next";
import { PORTFOLIO } from "@/data/portfolio";
import { SubpageShell } from "@/components/SubpageShell";

export const metadata: Metadata = {
  title: `About — ${PORTFOLIO.displayName}`,
  description: PORTFOLIO.about.bio,
};

export default function AboutPage() {
  return (
    <SubpageShell
      activeNav="about"
      label="commit: add README, who I am"
      title="About"
      subtitle="Full-stack developer with a front-end heart, based in Thane, India."
      accentColor="#233044"
    >
      <section className="max-w-[1380px] mx-auto px-[5vw] py-12 sm:py-20 border-t border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <div className="rounded-[18px] overflow-hidden border border-white/12 bg-[#161618] aspect-[4/5] relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PORTFOLIO.portrait.src}
                alt={PORTFOLIO.portrait.alt}
                className="w-full h-full object-cover object-top grayscale contrast-[1.06]"
              />
            </div>
          </div>

          {/* Bio + Education */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-5">
              <p className="text-[clamp(1.35rem,2.3vw,2.05rem)] leading-[1.38] font-semibold tracking-[-0.02em] text-[#f3f1e9]">
                {PORTFOLIO.about.bio}
              </p>
              <a
                href="/#contact"
                className="inline-block text-[clamp(1.2rem,2vw,1.6rem)] font-semibold text-[#ff6a13] border-b-2 border-[#ff6a13] pb-0.5 hover:opacity-80 transition-opacity"
              >
                {PORTFOLIO.about.cta}
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/12">
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                  Education
                </p>
                <p className="text-base font-semibold text-white">
                  B.E. Computer Engineering
                </p>
                <p className="text-sm text-white/65">
                  A. P. Shah Institute of Technology, Thane — University of Mumbai
                </p>
                <p className="text-xs font-mono text-[#ff6a13] pt-1">
                  2023 – May 2027 (Expected)
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                  Location &amp; Status
                </p>
                <p className="text-base font-semibold text-white">
                  {PORTFOLIO.location}
                </p>
                <p className="text-sm text-white/65">
                  Open to software development internships and roles.
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-white/12 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                Focus Areas
              </p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  "Frontend Engineering",
                  "Full-Stack Web",
                  "UI/UX & Motion",
                  "AI / ML Integration",
                  "REST APIs",
                  "PostgreSQL & MongoDB",
                ].map((area) => (
                  <span
                    key={area}
                    className="px-4 py-1.5 rounded-full text-xs font-medium border border-white/20 text-white/85"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
