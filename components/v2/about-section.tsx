import { contact, experience } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="about grid16" data-snap-section aria-labelledby="about-title">
      <h2 id="about-title" className="rail label muted">
        About
      </h2>
      <div className="about-copy">
        <p className="display">
          I design interfaces for AI and commerce, and build the systems that keep them
          consistent across products, campaigns and screens.
        </p>
        <p className="reading">
          At Biglight, that meant reusable modules George could adapt across mobile, web and
          email. At Rezolve Ai, it meant working with the CTO and CPO on how a shopper moves
          from a conversation to a product choice. Motion and systems work let me test those
          decisions in context, not as isolated screens.
        </p>
      </div>
      <div className="about-links">
        <a className="label text-link" href={contact.cv} download>
          Download CV <span className="muted">(DOCX)</span>
        </a>
      </div>
    </section>
  );
}

export function ExperienceGrid() {
  return (
    <section className="experience" data-snap-section aria-labelledby="experience-title">
      <h2 id="experience-title" className="sr-only">
        Experience
      </h2>
      {experience.map((group) => (
        <div key={group.category} className="experience-row grid16" style={{ marginInline: "var(--edge)", paddingInline: 0 }}>
          <h3 className="label muted">{group.category}</h3>
          {group.entries.map((entry) => (
            <div key={entry.title} className="experience-entry detail">
              <span>{entry.title}</span>
              <span className="muted">{entry.detail}</span>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
