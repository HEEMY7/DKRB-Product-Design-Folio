import { otherWork, publishedProjects } from "@/data/portfolio";
import { SiteHeader } from "@/components/v2/site-header";
import { HeroStatement } from "@/components/v2/hero-statement";
import { FeaturedProject } from "@/components/v2/featured-project";
import { ProjectAccordion } from "@/components/v2/project-accordion";
import { ProjectPagination } from "@/components/v2/project-pagination";
import { AboutSection, ExperienceGrid } from "@/components/v2/about-section";
import { ContactFooter } from "@/components/v2/contact-footer";
import { HomeScroller } from "@/components/v2/home-scroller";

export default function Home() {
  const year = new Date().getFullYear();
  const paginationItems = [
    ...publishedProjects.map((p) => ({ id: p.slug, label: p.title })),
    ...(otherWork.length ? [{ id: "other-work", label: "Other work" }] : []),
  ];

  return (
    <>
      <SiteHeader canvas="paper" />
      <main id="main" tabIndex={-1}>
        <HeroStatement
          lines={[
            "I’m Dominic, a product designer in London.",
            "I design interfaces for AI and commerce,",
            "and build the systems behind them.",
          ]}
          location="London"
          year={year}
        />
        <div id="work">
          {publishedProjects.map((project, i) => (
            <FeaturedProject key={project.slug} project={project} index={i} />
          ))}
        </div>
        <ProjectAccordion items={otherWork} />
        <AboutSection />
        <ExperienceGrid />
      </main>
      <ContactFooter year={year} />
      <ProjectPagination items={paginationItems} />
      <HomeScroller />
    </>
  );
}
