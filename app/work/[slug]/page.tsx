import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNextProject, getProject, publishedProjects } from "@/data/portfolio";
import { SiteHeader } from "@/components/v2/site-header";
import { CaseStudyHeader, CaseStudySection, NextProject } from "@/components/v2/case-study";
import { ContactFooter } from "@/components/v2/contact-footer";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.title} — Dominic Kirby`,
    description: project.studySummary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <SiteHeader canvas="study" />
      <main id="main" tabIndex={-1} className="study">
        <article aria-labelledby="study-title">
          <CaseStudyHeader project={project} />
          {project.sections.map((section) => (
            <CaseStudySection key={section.id} section={section} />
          ))}
        </article>
        <NextProject next={getNextProject(project.slug)} />
      </main>
      <ContactFooter year={new Date().getFullYear()} context={project.title} />
    </>
  );
}
