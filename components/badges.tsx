import type { DocType } from "@/lib/doc-types";

const typeStyles: Record<DocType, string> = {
  tutorial: "bg-brand-50 text-brand-700 ring-brand-100",
  guide: "bg-sky-50 text-sky-700 ring-sky-100",
  reference: "bg-violet-50 text-violet-700 ring-violet-100",
  changelog: "bg-accent-100 text-accent-600 ring-accent-300/50",
};

export function TypeBadge({ type }: { type: DocType }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold tracking-wide uppercase ring-1 ring-inset ${typeStyles[type]}`}
    >
      {type}
    </span>
  );
}

export function DraftBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-ink-900/5 px-2 py-0.5 text-[0.6875rem] font-semibold tracking-wide text-ink-500 uppercase ring-1 ring-line-strong ring-inset">
      Draft
    </span>
  );
}

export function Tag({ label }: { label: string }) {
  return (
    <span className="rounded-md bg-surface-muted px-2 py-0.5 text-xs text-ink-500 ring-1 ring-line ring-inset">
      {label}
    </span>
  );
}
