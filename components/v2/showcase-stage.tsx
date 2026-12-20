import type { Media } from "@/data/portfolio";
import { MediaContent } from "./project-media";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Flat, borderless tinted stage. Multi-state work sits as equal upright screens
 * cropped into the bottom edge; a single desktop view is cropped the same way.
 */
export function ShowcaseStage({
  items,
  ratio,
  eager = false,
}: {
  items: Media[];
  ratio: string;
  eager?: boolean;
}) {
  const visible = items.filter((m) => isDev || m.kind !== "placeholder");
  if (visible.length === 0) return null;
  const single = visible.length === 1 ? visible[0] : undefined;
  const isPortraitRecording =
    single?.kind === "video" && single.height > single.width;
  const layout = visible.length > 1 ? "screens" : isPortraitRecording ? "phone" : "desktop";
  return (
    <div className="stage" data-layout={layout} style={{ aspectRatio: ratio }}>
      {visible.map((media, i) => (
        <div key={i} className="stage-surface">
          <MediaContent media={media} eager={eager} />
        </div>
      ))}
    </div>
  );
}
