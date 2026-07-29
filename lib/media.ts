import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

/**
 * Server-side helper that reads the intrinsic size of an image in `public/`.
 *
 * It lets authors write `![alt](/images/thing.png)` or `<Figure src="…" />`
 * without hand-writing dimensions, while still giving `next/image` the numbers
 * it needs to reserve space and avoid layout shift.
 */

const PUBLIC_DIR = path.join(process.cwd(), "public");

export type ImageSize = { width: number; height: number };

// Each file is measured once per process; the set of images is small and fixed.
const sizeCache = new Map<string, ImageSize | undefined>();

export function isLocalAsset(src: string): boolean {
  return src.startsWith("/") && !src.startsWith("//");
}

export function getImageSize(src: string): ImageSize | undefined {
  if (!isLocalAsset(src)) return undefined;
  if (sizeCache.has(src)) return sizeCache.get(src);

  let size: ImageSize | undefined;

  try {
    // Strip any query/hash, then resolve inside `public/` without escaping it.
    const relative = decodeURIComponent(src.split(/[?#]/)[0]).replace(/^\/+/, "");
    const filePath = path.join(PUBLIC_DIR, relative);

    if (path.relative(PUBLIC_DIR, filePath).startsWith("..")) {
      throw new Error(`Refusing to read outside public/: ${src}`);
    }

    const { width, height } = imageSize(fs.readFileSync(filePath));
    if (width && height) size = { width, height };
  } catch {
    // Missing file, unsupported format or a remote URL — the caller falls back
    // to an unoptimised <img>, which still renders correctly.
    size = undefined;
  }

  sizeCache.set(src, size);
  return size;
}
