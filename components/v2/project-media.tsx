import type { Media } from "@/data/portfolio";
import { InlineVideo } from "./inline-video";
import { Mockup } from "./yousame-mockup";
import { Placeholder } from "./placeholder";

export function MediaContent({
  media,
  active = true,
  eager = false,
}: {
  media: Media;
  active?: boolean;
  eager?: boolean;
}) {
  switch (media.kind) {
    case "image":
      return (
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          style={{
            objectFit: media.fit ?? "contain",
            objectPosition: media.position,
          }}
        />
      );
    case "video":
      return (
        <InlineVideo
          src={media.src}
          poster={media.poster}
          label={media.alt}
          width={media.width}
          height={media.height}
          active={active}
        />
      );
    case "mockup":
      return <Mockup name={media.name} label={media.alt} />;
    case "placeholder":
      return <Placeholder label={media.label} />;
  }
}

export function MediaFrame({
  media,
  ratio,
  active,
  eager,
  className,
}: {
  media: Media;
  ratio: string;
  active?: boolean;
  eager?: boolean;
  className?: string;
}) {
  if (media.kind === "placeholder" && process.env.NODE_ENV === "production") return null;
  const rounded =
    (media.kind === "image" || media.kind === "video") && media.rounded ? "true" : "false";
  return (
    <div
      className={["media-frame", className].filter(Boolean).join(" ")}
      style={{ aspectRatio: ratio }}
      data-rounded={rounded}
      data-trio={media.kind === "mockup" && media.name === "yousame-trio"}
    >
      <MediaContent media={media} active={active} eager={eager} />
    </div>
  );
}
