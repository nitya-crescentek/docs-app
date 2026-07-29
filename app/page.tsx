import Link from "next/link";

import { CategoryCard } from "@/components/category-card";
import { DocCard } from "@/components/doc-card";
import { ArrowRightIcon, SearchIcon } from "@/components/icons";
import { getAllDocs, getCategories, getRecentDocs } from "@/lib/docs";

export default function HomePage() {
  const categories = getCategories();
  const recent = getRecentDocs(6);
  const totalDocs = getAllDocs().length;

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        {/* Soft brand blobs, echoing the marketing site's hero. */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-24 size-[26rem] rounded-full bg-brand-100/60 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-32 size-[24rem] rounded-full bg-sky-100/60 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border-l-2 border-brand-500 bg-brand-50 py-1.5 pr-4 pl-3 font-display text-xs font-semibold tracking-widest text-ink-800 uppercase">
              <span className="size-1.5 rounded-full bg-brand-500" />
              CodeSocials Docs
            </span>

            <h1 className="mt-6 font-display text-4xl leading-[1.1] font-bold text-ink-900 sm:text-5xl lg:text-[3.5rem]">
              Everything you need to
              <br />
              <span className="brand-text-gradient">ship, configure and scale</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
              Step-by-step tutorials, setup guides and reference docs for every CodeSocials
              product — WordPress plugins, web apps and the websites we build.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/docs"
                className="brand-gradient inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-display text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(240,78,54,0.9)] transition-transform hover:-translate-y-0.5"
              >
                Browse the docs
                <ArrowRightIcon className="size-4" />
              </Link>

              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-white px-6 py-3.5 text-sm font-medium text-ink-500 transition-colors hover:border-brand-200 hover:text-brand-600"
              >
                <SearchIcon className="size-4" />
                Search articles
              </Link>
            </div>

            <dl className="mt-12 flex flex-wrap gap-4">
              <Stat value={String(totalDocs)} label="Articles published" />
              <Stat value={String(categories.length)} label="Product categories" />
            </dl>
          </div>
        </div>
      </section>

      <section id="products" className="scroll-mt-24 bg-surface-muted py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-ink-900">Browse by product</h2>
            <p className="mt-3 text-ink-500">
              Each category maps to a platform or product we support. Pick one to see every
              article for it.
            </p>
          </div>

          {categories.length > 0 ? (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <CategoryCard key={category.slug} category={category} />
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </div>
      </section>

      {recent.length > 0 ? (
        <section className="py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-bold text-ink-900">Latest articles</h2>
                <p className="mt-3 text-ink-500">Recently published and updated documentation.</p>
              </div>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                View all
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recent.map((doc) => (
                <DocCard key={doc.href} doc={doc} showCategory />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="min-w-[9rem] rounded-2xl border border-line bg-white px-6 py-5 shadow-card">
      <dt className="font-display text-3xl font-bold text-brand-500">{value}</dt>
      <dd className="mt-1 text-sm text-ink-400">{label}</dd>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="mt-10 rounded-2xl border border-dashed border-line-strong bg-white p-12 text-center">
      <h3 className="font-display text-lg font-semibold text-ink-900">No articles yet</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-ink-500">
        Add an <code className="font-mono text-brand-600">.mdx</code> file inside{" "}
        <code className="font-mono text-brand-600">content/&lt;category&gt;/</code> and it will
        appear here automatically.
      </p>
    </div>
  );
}
