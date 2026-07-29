import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";

import { categories, type CategoryConfig, type CategoryIcon } from "@/content/categories";
import { DOC_TYPES, type Category, type DocMeta, type DocType, type Heading } from "@/lib/doc-types";

export { DOC_TYPES };
export type { Category, DocMeta, DocType, Heading };

export const CONTENT_DIR = path.join(process.cwd(), "content");

type Frontmatter = {
  title?: string;
  description?: string;
  product?: string;
  type?: string;
  tags?: string[] | string;
  order?: number;
  date?: string | Date;
  updated?: string | Date;
  draft?: boolean;
};

const FALLBACK_ORDER = 9999;

function titleFromSlug(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function toIsoDate(value: string | Date | undefined): string | undefined {
  if (!value) return undefined;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString().slice(0, 10);
}

/**
 * Strips inline markdown so heading text reads cleanly in the table of contents.
 * Emphasis markers are only removed when they are actually delimiters — a bare
 * `_` inside `snake_case` has to survive, or the generated anchor id stops
 * matching the one `rehype-slug` derives from the rendered heading.
 */
function stripInlineMarkdown(text: string): string {
  return text
    .replace(/`([^`]*)`/g, "$1")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/~~(.+?)~~/g, "$1")
    .replace(/\*{1,3}(\S(?:.*?\S)?)\*{1,3}/g, "$1")
    .replace(/(?<![\w_])_{1,2}(\S(?:.*?\S)?)_{1,2}(?![\w_])/g, "$1")
    .trim();
}

/**
 * Pulls h2/h3 headings out of the raw MDX. Ids are generated with the same
 * slugger `rehype-slug` uses, so anchors line up with the rendered output.
 */
function extractHeadings(source: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  let insideFence = false;

  for (const line of source.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) {
      insideFence = !insideFence;
      continue;
    }
    if (insideFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;

    const text = stripInlineMarkdown(match[2]);
    if (!text) continue;

    headings.push({
      id: slugger.slug(text),
      text,
      level: match[1].length as 2 | 3,
    });
  }

  return headings;
}

function readingTimeOf(source: string): number {
  const words = source.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function categoryConfig(slug: string): CategoryConfig {
  return (
    categories.find((category) => category.slug === slug) ?? {
      slug,
      title: titleFromSlug(slug),
      description: "",
      icon: "book" as CategoryIcon,
      order: FALLBACK_ORDER,
    }
  );
}

function parseDoc(category: string, fileName: string): DocMeta {
  const slug = fileName.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(CONTENT_DIR, category, fileName), "utf8");

  let parsed: matter.GrayMatterFile<string>;
  try {
    parsed = matter(raw);
  } catch (error) {
    // Raw YAML errors don't say which file they came from, which makes a typo in
    // one article look like the whole site is broken.
    throw new Error(
      `Invalid frontmatter in content/${category}/${fileName}\n` +
        `  ${error instanceof Error ? error.message.split("\n")[0] : String(error)}\n` +
        `  Every key needs a space after the colon — "draft: true", not "draft:true".`,
      { cause: error },
    );
  }

  const { data, content } = parsed;
  const frontmatter = data as Frontmatter;

  const type = (
    DOC_TYPES.includes(frontmatter.type as DocType) ? frontmatter.type : "guide"
  ) as DocType;

  const tags = Array.isArray(frontmatter.tags)
    ? frontmatter.tags
    : typeof frontmatter.tags === "string"
      ? frontmatter.tags.split(",").map((tag) => tag.trim())
      : [];

  return {
    slug,
    category,
    categoryTitle: categoryConfig(category).title,
    href: `/docs/${category}/${slug}`,
    title: frontmatter.title?.trim() || titleFromSlug(slug),
    description: frontmatter.description?.trim() ?? "",
    product: frontmatter.product?.trim() || undefined,
    type,
    tags: tags.filter(Boolean),
    order: typeof frontmatter.order === "number" ? frontmatter.order : FALLBACK_ORDER,
    date: toIsoDate(frontmatter.date),
    updated: toIsoDate(frontmatter.updated),
    draft: frontmatter.draft === true,
    readingTime: readingTimeOf(content),
    headings: extractHeadings(content),
  };
}

function compareDocs(a: DocMeta, b: DocMeta): number {
  if (a.order !== b.order) return a.order - b.order;
  return a.title.localeCompare(b.title);
}

/**
 * Drafts are hidden everywhere by default, so `npm run dev` shows the same set
 * of articles as the live site. Set `SHOW_DRAFTS=1` (in `.env.local`, or on the
 * command line) to preview them while writing — it is ignored in production
 * builds, so a draft can never ship by accident.
 */
function shouldShowDrafts(): boolean {
  if (process.env.NODE_ENV === "production") return false;
  return process.env.SHOW_DRAFTS === "1" || process.env.SHOW_DRAFTS === "true";
}

/** Reads every `content/<category>/<slug>.mdx` file. */
export const getAllDocs = cache((): DocMeta[] => {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const categoryOrder = new Map(categories.map((category, index) => [category.slug, index]));
  const docs: DocMeta[] = [];

  for (const entry of fs.readdirSync(CONTENT_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;

    const files = fs
      .readdirSync(path.join(CONTENT_DIR, entry.name))
      .filter((file) => file.endsWith(".mdx"));

    for (const file of files) {
      docs.push(parseDoc(entry.name, file));
    }
  }

  const visible = shouldShowDrafts() ? docs : docs.filter((doc) => !doc.draft);

  return visible.sort((a, b) => {
    const categoryDelta =
      (categoryOrder.get(a.category) ?? FALLBACK_ORDER) -
      (categoryOrder.get(b.category) ?? FALLBACK_ORDER);
    if (categoryDelta !== 0) return categoryDelta;
    return compareDocs(a, b);
  });
});

export const getCategories = cache((): Category[] => {
  const docs = getAllDocs();
  const slugs = new Set([...categories.map((c) => c.slug), ...docs.map((d) => d.category)]);

  return [...slugs]
    .map((slug) => ({
      ...categoryConfig(slug),
      count: docs.filter((doc) => doc.category === slug).length,
    }))
    .filter((category) => category.count > 0)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
});

export function getCategory(slug: string): Category | undefined {
  return getCategories().find((category) => category.slug === slug);
}

export function getDocsByCategory(slug: string): DocMeta[] {
  return getAllDocs().filter((doc) => doc.category === slug);
}

export function getDoc(category: string, slug: string): DocMeta | undefined {
  return getAllDocs().find((doc) => doc.category === category && doc.slug === slug);
}

/** Previous/next links within the same category, following the sidebar order. */
export function getAdjacentDocs(category: string, slug: string) {
  const docs = getDocsByCategory(category);
  const index = docs.findIndex((doc) => doc.slug === slug);

  return {
    previous: index > 0 ? docs[index - 1] : undefined,
    next: index >= 0 && index < docs.length - 1 ? docs[index + 1] : undefined,
  };
}

export function getRecentDocs(limit = 6): DocMeta[] {
  return [...getAllDocs()]
    .sort((a, b) => (b.updated ?? b.date ?? "").localeCompare(a.updated ?? a.date ?? ""))
    .slice(0, limit);
}

/** Every tag in use, most common first — used by the docs filter bar. */
export function getAllTags(): string[] {
  const counts = new Map<string, number>();
  for (const doc of getAllDocs()) {
    for (const tag of doc.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([tag]) => tag);
}

export function formatDate(value?: string): string | undefined {
  if (!value) return undefined;
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
