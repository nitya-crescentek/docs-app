import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DraftBadge, Tag, TypeBadge } from "@/components/badges";
import { DocSidebar } from "@/components/doc-sidebar";
import { ArrowLeftIcon, ArrowRightIcon, ListIcon } from "@/components/icons";
import { TableOfContents } from "@/components/table-of-contents";
import { formatDate, getAdjacentDocs, getAllDocs, getDoc } from "@/lib/docs";

export function generateStaticParams() {
  return getAllDocs().map((doc) => ({ category: doc.category, slug: doc.slug }));
}

export const dynamicParams = false;

export async function generateMetadata(
  props: PageProps<"/docs/[category]/[slug]">,
): Promise<Metadata> {
  const { category, slug } = await props.params;
  const doc = getDoc(category, slug);

  if (!doc) return {};

  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: doc.href },
    openGraph: {
      type: "article",
      title: doc.title,
      description: doc.description,
      url: doc.href,
      publishedTime: doc.date,
      modifiedTime: doc.updated ?? doc.date,
      tags: doc.tags,
    },
  };
}

export default async function DocPage(props: PageProps<"/docs/[category]/[slug]">) {
  const { category, slug } = await props.params;
  const doc = getDoc(category, slug);

  if (!doc) notFound();

  // Split into two interpolations so the bundler can resolve the nested folder.
  const { default: Content } = await import(`@/content/${category}/${slug}.mdx`);
  const { previous, next } = getAdjacentDocs(category, slug);
  const updated = formatDate(doc.updated ?? doc.date);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[15rem_minmax(0,1fr)_14rem] xl:gap-12">
        <aside className="hidden lg:block">
          <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto py-10 pr-2">
            <DocSidebar currentHref={doc.href} />
          </div>
        </aside>

        <article className="min-w-0 py-10">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/docs" className="hover:text-brand-600">
                  Docs
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={`/docs/${doc.category}`} className="hover:text-brand-600">
                  {doc.categoryTitle}
                </Link>
              </li>
            </ol>
          </nav>

          <header className="mt-5 border-b border-line pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <TypeBadge type={doc.type} />
              {doc.draft ? <DraftBadge /> : null}
              {doc.product ? (
                <span className="text-xs font-medium text-ink-400">{doc.product}</span>
              ) : null}
            </div>

            <h1 className="mt-4 font-display text-4xl leading-tight font-bold text-ink-900">
              {doc.title}
            </h1>

            {doc.description ? (
              <p className="mt-4 text-lg leading-relaxed text-ink-500">{doc.description}</p>
            ) : null}

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-400">
              <span>{doc.readingTime} min read</span>
              {updated ? <span>Updated {updated}</span> : null}
            </div>
          </header>

          {/* Mobile table of contents */}
          {doc.headings.length > 0 ? (
            <details className="mt-6 rounded-xl border border-line bg-surface-muted p-4 xl:hidden">
              <summary className="flex cursor-pointer items-center gap-2 font-display text-sm font-semibold text-ink-900">
                <ListIcon className="size-4 text-brand-500" />
                On this page
              </summary>
              <ul className="mt-3 space-y-1.5 text-sm">
                {doc.headings.map((heading) => (
                  <li key={heading.id} className={heading.level === 3 ? "pl-4" : undefined}>
                    <a href={`#${heading.id}`} className="text-ink-500 hover:text-brand-600">
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}

          <div className="prose mt-8">
            <Content />
          </div>

          {doc.tags.length > 0 ? (
            <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-line pt-6">
              <span className="text-sm text-ink-400">Tags:</span>
              {doc.tags.map((tag) => (
                <Tag key={tag} label={tag} />
              ))}
            </div>
          ) : null}

          {previous || next ? (
            <nav
              aria-label="Article navigation"
              className="mt-10 grid gap-4 border-t border-line pt-8 sm:grid-cols-2"
            >
              {previous ? (
                <Link
                  href={previous.href}
                  className="group flex flex-col rounded-xl border border-line p-4 transition-colors hover:border-brand-200 hover:bg-surface-warm"
                >
                  <span className="flex items-center gap-1.5 text-xs font-medium text-ink-400">
                    <ArrowLeftIcon className="size-3.5" />
                    Previous
                  </span>
                  <span className="mt-1.5 font-display text-sm font-semibold text-ink-900 group-hover:text-brand-600">
                    {previous.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}

              {next ? (
                <Link
                  href={next.href}
                  className="group flex flex-col rounded-xl border border-line p-4 text-right transition-colors hover:border-brand-200 hover:bg-surface-warm sm:col-start-2"
                >
                  <span className="flex items-center justify-end gap-1.5 text-xs font-medium text-ink-400">
                    Next
                    <ArrowRightIcon className="size-3.5" />
                  </span>
                  <span className="mt-1.5 font-display text-sm font-semibold text-ink-900 group-hover:text-brand-600">
                    {next.title}
                  </span>
                </Link>
              ) : null}
            </nav>
          ) : null}
        </article>

        <aside className="hidden xl:block">
          <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto py-10">
            <TableOfContents headings={doc.headings} />
          </div>
        </aside>
      </div>
    </div>
  );
}
