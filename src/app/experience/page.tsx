import type { Metadata } from "next";
import { PORTFOLIO } from "@/data/portfolio";
import { SubpageShell } from "@/components/SubpageShell";
import { ExperienceDeepDive } from "@/components/ExperienceDeepDive";

export const metadata: Metadata = {
  title: `Experience — ${PORTFOLIO.displayName}`,
  description:
    "Detailed breakdown of Bhavith's Full Stack Development Internship at SocialLords (May 2026 – July 2026).",
};

export default function ExperiencePage() {
  return (
    <SubpageShell
      activeNav="experience"
      label="log: SocialLords internship"
      title="Experience"
      subtitle="Full Stack Development Intern at SocialLords (May 2026 – July 2026) — a deeper look at what I built beyond the homepage summary."
      accentColor="#47302a"
    >
      <ExperienceDeepDive />
    </SubpageShell>
  );
}
