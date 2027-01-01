import type { Metadata } from "next";
import { PORTFOLIO } from "@/data/portfolio";
import { SubpageShell } from "@/components/SubpageShell";
import { SkillsShowcase } from "@/components/SkillsShowcase";

export const metadata: Metadata = {
  title: `Skills — ${PORTFOLIO.displayName}`,
  description:
    "Technologies, frameworks, databases, AI/ML tools, and the real projects built with them.",
};

export default function SkillsPage() {
  return (
    <SubpageShell
      activeNav="skills"
      label="chore: install dependencies"
      title="Skills"
      subtitle="No subjective percentage bars — every technology below is tied directly to the projects and internship work where I used it."
      accentColor="#173a38"
    >
      <SkillsShowcase />
    </SubpageShell>
  );
}
