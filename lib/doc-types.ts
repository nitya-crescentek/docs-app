/**
 * Shapes shared by the server-side content loader (`lib/docs.ts`) and the
 * client components. Kept free of `node:fs` so it is safe to import from a
 * `"use client"` module.
 */
import type { CategoryConfig } from "@/content/categories";

/** Kind of document — drives the badge colour and the type filter. */
export const DOC_TYPES = ["tutorial", "guide", "reference", "changelog"] as const;
export type DocType = (typeof DOC_TYPES)[number];

export type Heading = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type DocMeta = {
  /** File name without extension. */
  slug: string;
  /** Folder name inside `content/`. */
  category: string;
  categoryTitle: string;
  href: string;
  title: string;
  description: string;
  /** Optional product name, e.g. "Share Buttons Pro". Free-form. */
  product?: string;
  type: DocType;
  tags: string[];
  /** Sort position inside its category. Lower first, unset goes last. */
  order: number;
  date?: string;
  updated?: string;
  draft: boolean;
  readingTime: number;
  headings: Heading[];
};

export type Category = CategoryConfig & { count: number };
