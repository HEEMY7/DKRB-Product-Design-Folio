import Link from "next/link";
import type { Link as LinkItem, Project, StudyMedia, StudySection } from "@/data/portfolio";
import { MediaFrame } from "./project-media";
import { ExternalLink } from "./project-metadata";
import { ShowcaseStage } from "./showcase-stage";

const isDev = process.env.NODE_ENV !== "production";

export function CaseStudyHeader({ project }: { project: Project }) {
  const facts = [
    { label: "Years", value: project.years },
    { label: "Role", value: project.role },
    { label: "Scope", value: project.scope },
  ];
  return (
    <header className="study-header grid16">
      <h1 id="study-title" className="display">
        {project.title}
      </h1>
      <div className="study-lead">
        <p className="reading">{project.studySummary}</p>
        <dl className="study-facts detail">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd className={f.label === "Years" ? "tabular" : undefined}>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {project.cover.length > 0 ? (
        <figure className="study-cover">
          <ShowcaseStage items={project.cover} ratio={project.coverRatio} eager />
          {project.coverNote ? (
            <figcaption className="detail muted">{project.coverNote}</figcaption>
          ) : null}
        </figure>
      ) : null}
    </header>
  );
}

function SectionMedia({ media }: { media: StudyMedia }) {
  const visible = media.items.filter((m) => isDev || m.kind !== "placeholder");
  if (visible.length === 0) return null;
  let content;
  if (media.stage) {
    content = <ShowcaseStage items={visible} ratio={media.ratio} />;
  } else if (media.layout === "sequence") {
    content = (
      <div className="sequence">
        {visible.map((m, i) => (
          <MediaFrame key={i} media={m} ratio={media.ratio} />
        ))}
      </div>
    );
  } else {
    content = <MediaFrame media={visible[0]} ratio={media.ratio} />;
  }
  return (
    <figure className="study-media" data-layout={media.layout}>
      {content}
      <figcaption className="detail muted">{media.caption}</figcaption>
    </figure>
  );
}

function StudyLinks({ links }: { links?: LinkItem[] }) {
  if (!links?.length) return null;
  return (
    <div className="study-links">
      {links.map((link) => (
        <ExternalLink key={link.href} link={link} className="detail text-link" />
      ))}
    </div>
  );
}

export function CaseStudySection({ section }: { section: StudySection }) {
  if (section.draft && !isDev) return null;
  const headingId = `${section.id}-heading`;
  const draft = section.draft ? (
    <p className="draft-flag detail">Draft · verify before publishing</p>
  ) : null;

  switch (section.variant) {
    case "chapter":
      return (
        <section className="study-block chapter grid16" aria-labelledby={headingId}>
          {draft}
          <h2 id={headingId} className="label">
            {section.label}
          </h2>
          <p className="display statement">{section.statement}</p>
          {section.media ? <SectionMedia media={section.media} /> : null}
        </section>
      );
    case "prose":
      return (
        <section className="study-block prose grid16" aria-labelledby={headingId}>
          {draft}
          <div className="copy">
            <h2 id={headingId} className="label">
              {section.label}
            </h2>
            {section.body.map((p, i) => (
              <p key={i} className="reading">
                {p}
              </p>
            ))}
            <StudyLinks links={section.links} />
          </div>
        </section>
      );
    case "feature":
      return (
        <section className="study-block feature-story grid16" aria-labelledby={headingId}>
          {draft}
          <div className="copy">
            <h3 id={headingId} className="feature-heading">
              {section.heading}
            </h3>
            <p className="reading">{section.body}</p>
            <StudyLinks links={section.links} />
          </div>
          {section.media ? <SectionMedia media={section.media} /> : null}
        </section>
      );
    case "interlude":
      return (
        <div className="study-block interlude grid16">
          {draft}
          <SectionMedia media={section.media} />
        </div>
      );
    case "outcomes":
      return (
        <section className="study-block outcomes grid16" aria-labelledby={headingId}>
          {draft}
          <h2 id={headingId} className="label">
            {section.label}
          </h2>
          <dl className="outcome-facts">
            {section.facts.map((f) => (
              <div key={f.caption}>
                <dt className="display tabular">{f.value}</dt>
                <dd className="detail muted">{f.caption}</dd>
              </div>
            ))}
          </dl>
          <p className="reading reflection">{section.reflection}</p>
        </section>
      );
  }
}

export function NextProject({ next }: { next?: Project }) {
  return (
    <nav className="study-nav grid16" aria-label="Case study navigation">
      <Link href="/#work" className="label text-link back-link">
        <span aria-hidden="true">← </span>Back to Work
      </Link>
      {next ? (
        <Link href={`/work/${next.slug}`} className="label text-link next-link">
          Next Project: {next.title} <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </nav>
  );
}
