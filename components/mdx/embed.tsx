import type { ReactNode } from "react";

export type EmbedProps = {
  src: string;
  /** Required — screen readers announce this in place of the frame's contents. */
  title: string;
  caption?: ReactNode;
  /** CSS aspect ratio, e.g. `"16 / 9"` or `"4 / 3"`. */
  ratio?: string;
  allow?: string;
};

const DEFAULT_ALLOW =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen";

/**
 * Responsive, lazy-loaded iframe for third-party players and tools —
 * Vimeo, Loom, CodeSandbox, StackBlitz and friends.
 */
export function Embed({ src, title, caption, ratio = "16 / 9", allow }: EmbedProps) {
  return (
    <figure className="media-figure">
      <div className="relative w-full overflow-hidden rounded-xl" style={{ aspectRatio: ratio }}>
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow={allow ?? DEFAULT_ALLOW}
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full border-0"
        />
      </div>

      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export type YouTubeProps = {
  /** The id from the watch URL, e.g. `dQw4w9WgXcQ`. */
  id: string;
  title: string;
  caption?: ReactNode;
  /** Start playback this many seconds in. */
  start?: number;
};

/** YouTube embed via the no-cookie domain, so nothing is set until playback. */
export function YouTube({ id, title, caption, start }: YouTubeProps) {
  const params = new URLSearchParams({ rel: "0", modestbranding: "1" });
  if (start) params.set("start", String(start));

  return (
    <Embed
      src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
      title={title}
      caption={caption}
    />
  );
}
