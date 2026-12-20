import { contact } from "@/data/portfolio";

export function ContactFooter({ year, context = "Dominic Kirby" }: { year: number; context?: string }) {
  return (
    <footer id="contact" className="contact grid16" data-snap-section aria-labelledby="contact-title">
      <h2 id="contact-title" className="display">
        Have a project in mind, or just want to get in touch?
      </h2>
      <div className="contact-destinations">
        <a href={`mailto:${contact.email}`}>
          <span className="label">
            Get in touch <span className="arrow" aria-hidden="true">↗</span>
          </span>
          <span className="detail">{contact.email}</span>
        </a>
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
          <span className="label">
            Connect on LinkedIn <span className="arrow" aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </span>
          <span className="detail">{contact.linkedinLabel}</span>
        </a>
      </div>
      <div className="contact-meta label">
        <span className="tabular">©{year}</span>
        <span>{context}</span>
      </div>
    </footer>
  );
}
