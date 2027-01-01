import type { Metadata } from "next";
import { PORTFOLIO } from "@/data/portfolio";
import { SubpageShell } from "@/components/SubpageShell";
import { WorkPageContent } from "@/components/WorkPageContent";

export const metadata: Metadata = {
  title: `Work — ${PORTFOLIO.displayName}`,
  description:
    "Selected case studies: ViShield, FitSense, Askora, and VStudy.",
};

export default function WorkPage() {
  return (
    <SubpageShell
      activeNav="work"
      label="feat: ship four projects"
      title="Selected Work"
      subtitle="AI systems, full-stack applications, and mobile products — click any card to open the full case study."
      accentColor="#173a38"
    >
      <WorkPageContent />
    </SubpageShell>
  );
}
