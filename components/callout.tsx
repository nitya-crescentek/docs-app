import type { ReactNode } from "react";

import { CheckIcon, InfoIcon, WarningIcon } from "@/components/icons";

type Variant = "note" | "tip" | "warning";

const variants: Record<
  Variant,
  { icon: typeof InfoIcon; wrapper: string; iconColor: string; label: string }
> = {
  note: {
    icon: InfoIcon,
    wrapper: "border-sky-200 bg-sky-50/70",
    iconColor: "text-sky-500",
    label: "Note",
  },
  tip: {
    icon: CheckIcon,
    wrapper: "border-emerald-200 bg-emerald-50/70",
    iconColor: "text-emerald-500",
    label: "Tip",
  },
  warning: {
    icon: WarningIcon,
    wrapper: "border-accent-300 bg-accent-100/60",
    iconColor: "text-accent-600",
    label: "Warning",
  },
};

/** Usage inside MDX: `<Callout type="warning" title="Back up first">…</Callout>` */
export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: Variant;
  title?: string;
  children: ReactNode;
}) {
  const variant = variants[type] ?? variants.note;
  const Icon = variant.icon;

  return (
    <div className={`flex gap-3 rounded-xl border p-4 ${variant.wrapper}`}>
      <Icon className={`mt-0.5 size-5 shrink-0 ${variant.iconColor}`} />
      <div className="min-w-0 text-[0.9375rem] leading-relaxed [&>*+*]:mt-2">
        <p className="font-display font-semibold text-ink-900">{title ?? variant.label}</p>
        {children}
      </div>
    </div>
  );
}
