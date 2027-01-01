import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PORTFOLIO } from "@/data/portfolio";
import { ProjectCaseStudy } from "@/components/ProjectCaseStudy";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PORTFOLIO.projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO.projects.find((p) => p.id === slug);
  if (!project) return { title: PORTFOLIO.pageTitle };
  return {
    title: `${project.title} — ${PORTFOLIO.displayName}`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const idx = PORTFOLIO.projects.findIndex((p) => p.id === slug);
  if (idx === -1) notFound();

  const project = PORTFOLIO.projects[idx];
  const nextProject = PORTFOLIO.projects[(idx + 1) % PORTFOLIO.projects.length];

  return <ProjectCaseStudy project={project} nextProject={nextProject} />;
}
