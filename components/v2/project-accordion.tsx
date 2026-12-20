"use client";

import { useState } from "react";
import type { OtherWork } from "@/data/portfolio";
import { MediaFrame } from "./project-media";
import { ExternalLink } from "./project-metadata";

export function ProjectAccordion({ items }: { items: OtherWork[] }) {
  const [selected, setSelected] = useState(items[0]?.id);
  if (items.length === 0) return null;
  const single = items.length === 1;

  return (
    <section
      id="other-work"
      className="other-work"
      data-snap-section
      data-project-section
      aria-labelledby="other-work-title"
    >
      <div className="grid16">
        <div className="rail">
          <h2 id="other-work-title" className="label other-work-heading muted">
            Other work
          </h2>
          <div className="acc-list">
            {items.map((item) => {
              const open = item.id === selected;
              return (
                <div key={item.id} className="acc-item">
                  <h3 className="label">
                    {single ? (
                      <span className="acc-static">{item.title}</span>
                    ) : (
                      <button
                        type="button"
                        id={`${item.id}-trigger`}
                        className="acc-trigger label"
                        aria-expanded={open}
                        aria-controls={`${item.id}-panel`}
                        onClick={() => setSelected(item.id)}
                      >
                        {item.title}
                        <span aria-hidden="true">{open ? "−" : "+"}</span>
                      </button>
                    )}
                  </h3>
                  <div
                    id={`${item.id}-panel`}
                    role="region"
                    aria-labelledby={single ? undefined : `${item.id}-trigger`}
                    aria-label={single ? item.title : undefined}
                    className="acc-panel"
                    hidden={!open}
                  >
                    <p className="detail">{item.description}</p>
                    {item.link ? (
                      <ExternalLink link={item.link} className="detail text-link" />
                    ) : null}
                    <div className="acc-inline-preview">
                      <MediaFrame media={item.media} ratio="869 / 489" active={open} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="feature acc-preview">
          {items.map((item) => {
            const active = item.id === selected;
            return (
              <div
                key={item.id}
                className="acc-layer"
                data-active={active}
                aria-hidden={!active}
              >
                <MediaFrame media={item.media} ratio="869 / 489" active={active} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
