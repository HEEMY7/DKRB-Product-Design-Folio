export function HeroStatement({
  lines,
  location,
  year,
}: {
  lines: string[];
  location: string;
  year: number;
}) {
  return (
    <section id="top" className="hero grid16" data-snap-section aria-label="Introduction">
      <h1 className="display hero-reveal" data-motion>
        {lines.map((line, i) => (
          <span key={i} className="line">
            {line}
            {i < lines.length - 1 ? " " : null}
          </span>
        ))}
      </h1>
      <p className="hero-corner label" data-side="start">
        {location}
      </p>
      <p className="hero-corner label" data-side="end">
        <span className="sr-only">Copyright </span>© {year}
      </p>
    </section>
  );
}
