import type { ReactNode } from "react";

import { getImageSize } from "@/lib/media";

const MIME_TYPES: Record<string, string> = {
  mp4: "video/mp4",
  webm: "video/webm",
  ogv: "video/ogg",
  ogg: "video/ogg",
  mov: "video/quicktime",
};

function mimeTypeOf(src: string): string | undefined {
  const extension = src.split(/[?#]/)[0].split(".").pop()?.toLowerCase();
  return extension ? MIME_TYPES[extension] : undefined;
}

export type VideoProps = {
  /** Path in `public/`, or several paths to offer the browser a choice of formats. */
  src: string | string[];
  /** Still frame shown before playback. Also fixes the layout size. */
  poster?: string;
  caption?: ReactNode;
  /** Plays silently on loop with no controls — a drop-in replacement for a GIF. */
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  /** Fallback aspect ratio used when there is no poster to measure. */
  ratio?: string;
};

/**
 * Self-hosted video from `public/`. The poster's dimensions are read at build
 * time so the player reserves the right space before anything loads.
 */
export function Video({
  src,
  poster,
  caption,
  autoPlay = false,
  loop,
  muted,
  controls,
  ratio,
}: VideoProps) {
  const sources = (Array.isArray(src) ? src : [src]).filter(Boolean);
  const posterSize = poster ? getImageSize(poster) : undefined;

  // An autoplaying video has to be muted, and reads as an animation rather than
  // a player — so it loops and hides its controls unless told otherwise.
  const isAmbient = autoPlay;
  const aspectRatio =
    ratio ?? (posterSize ? `${posterSize.width} / ${posterSize.height}` : "16 / 9");

  return (
    <figure className="media-figure">
      <video
        controls={controls ?? !isAmbient}
        poster={poster}
        autoPlay={autoPlay}
        muted={muted ?? isAmbient}
        loop={loop ?? isAmbient}
        playsInline
        preload={isAmbient ? "auto" : "metadata"}
        style={{ aspectRatio }}
        className="w-full"
      >
        {sources.map((source) => (
          <source key={source} src={source} type={mimeTypeOf(source)} />
        ))}
        Your browser can&rsquo;t play this video.{" "}
        <a href={sources[0]} download>
          Download it instead
        </a>
        .
      </video>

      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
