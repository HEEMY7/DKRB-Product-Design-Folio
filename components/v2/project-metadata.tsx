import type { Link as LinkType } from "@/data/portfolio";

export function ExternalLink({ link, className }: { link: LinkType; className?: string }) {
  const external = /^https?:/.test(link.href);
  return (
    <a
      href={link.href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {link.label} <span className="arrow" aria-hidden="true">↗</span>
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

export function ProjectMetadata({
  years,
  role,
  scope,
  links,
}: {
  years?: string;
  role?: string;
  scope?: string;
  links?: LinkType[];
}) {
  const rows = [
    { label: "Years", value: years },
    { label: "Role", value: role },
    { label: "Scope", value: scope },
  ].filter((r) => r.value);
  return (
    <dl className="meta">
      {rows.map((row) => (
        <div className="meta-row detail" key={row.label}>
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
      {links && links.length > 0 ? (
        <div className="meta-row detail">
          <dt>Links</dt>
          <dd>
            {links.map((link) => (
              <ExternalLink key={link.href} link={link} className="text-link" />
            ))}
          </dd>
        </div>
      ) : null}
    </dl>
  );
}
