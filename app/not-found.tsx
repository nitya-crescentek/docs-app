import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-28 text-center sm:px-6">
      <span className="brand-text-gradient font-display text-6xl font-bold">404</span>
      <h1 className="mt-4 font-display text-3xl font-bold text-ink-900">Page not found</h1>
      <p className="mt-3 max-w-md text-ink-500">
        That article may have been moved or renamed. Try browsing the documentation index
        instead.
      </p>
      <Link
        href="/docs"
        className="brand-gradient mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-display text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(240,78,54,0.9)] transition-transform hover:-translate-y-0.5"
      >
        Browse the docs
        <ArrowRightIcon className="size-4" />
      </Link>
    </div>
  );
}
