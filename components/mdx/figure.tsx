import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

import { getImageSize } from "@/lib/media";

/** Width the article column tops out at, used to pick a source width. */
const ARTICLE_SIZES = "(min-width: 1280px) 720px, (min-width: 1024px) 62vw, 100vw";

export type FigureProps = {
  /** `/images/…` path, a remote URL, or a statically imported image. */
  src: string | StaticImageData;
  alt?: string;
  caption?: ReactNode;
  /** Only needed when the size can't be read from `public/` (e.g. remote images). */
  width?: number;
  height?: number;
  /** Set on the one image above the fold; everything else lazy-loads. */
  priority?: boolean;
  /** `false` drops the rounded border — better for diagrams and transparent PNGs. */
  frame?: boolean;
};

/**
 * Image wrapper for MDX. Resolves the intrinsic size of local files at build
 * time so `next/image` can reserve space, and falls back to a plain `<img>`
 * when the dimensions can't be determined.
 */
export function Figure({
  src,
  alt = "",
  caption,
  width,
  height,
  priority = false,
  frame = true,
}: FigureProps) {
  const isStaticImport = typeof src !== "string";
  const resolved = isStaticImport ? undefined : getImageSize(src);
  const finalWidth = width ?? resolved?.width;
  const finalHeight = height ?? resolved?.height;
  const canOptimise = isStaticImport || (finalWidth !== undefined && finalHeight !== undefined);

  return (
    <figure className={`media-figure${frame ? "" : " figure-plain"}`}>
      {canOptimise ? (
        <Image
          src={src}
          alt={alt}
          {...(isStaticImport ? {} : { width: finalWidth, height: finalHeight })}
          sizes={ARTICLE_SIZES}
          priority={priority}
          className="h-auto w-full"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- size unknown, so next/image can't be used
        <img
          src={typeof src === "string" ? src : ""}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-auto w-full"
        />
      )}

      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

/**
 * Backs plain markdown images: `![alt](/images/x.png "optional caption")`.
 * The markdown title becomes the caption.
 */
export function MdxImage({
  src,
  alt,
  title,
}: {
  src?: string;
  alt?: string;
  title?: string;
}) {
  if (!src) return null;
  return <Figure src={src} alt={alt ?? ""} caption={title} />;
}
