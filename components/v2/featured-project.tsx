import type { Project } from "@/data/portfolio";
import { MediaContent } from "./project-media";
import { ProjectMetadata } from "./project-metadata";
import { StudyLink } from "./study-link";

export function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const headingId = `${project.slug}-title`;
  const isVideo = project.preview.kind === "video";
  const rounded =
    (project.preview.kind === "image" || project.preview.kind === "video") &&
    project.preview.rounded;

  return (
    <section
      id={project.slug}
      className="featured"
      data-snap-section
      data-project-section
      data-label={project.title}
      aria-labelledby={headingId}
    >
      <div className="featured-inner grid16">
        <div className="rail project-info">
          <div className="project-copy">
            <h2 id={headingId} className="label">
              <StudyLink slug={project.slug} className="project-title" linkId={`${project.slug}-title`}>
                {project.title}
              </StudyLink>
            </h2>
            <p className="detail">{project.summary[0]}</p>
            <p className="detail">{project.summary[1]}</p>
          </div>
          <ProjectMetadata
            years={project.years}
            role={project.role}
            scope={project.scope}
            links={project.links}
          />
          <StudyLink
            slug={project.slug}
            className="study-cta label text-link"
            linkId={`${project.slug}-cta`}
          >
            Read case study <span className="arrow" aria-hidden="true">→</span>
          </StudyLink>
        </div>

        <div className="feature">
          <div className="media-stack">
            <StudyLink
              slug={project.slug}
              className="media-link"
              linkId={`${project.slug}-media`}
              aria-label={project.previewLabel}
              data-cursor="view"
            >
              <div
                className="media-frame"
                style={{ aspectRatio: project.previewRatio }}
                data-rounded={rounded ? "true" : "false"}
                data-trio={project.preview.kind === "mockup" && project.preview.name === "yousame-trio"}
              >
                <MediaContent media={project.preview} eager={index === 0} />
              </div>
            </StudyLink>
          </div>
          {project.previewNote ? (
            <p className="detail muted media-note">
              {project.previewNote}
              {isVideo ? " · muted loop" : null}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
