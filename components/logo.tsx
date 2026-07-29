import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group flex items-center gap-2.5" aria-label="CodeSocials Docs — home">
      <span className="brand-gradient flex size-9 items-center justify-center rounded-xl text-white shadow-[0_6px_16px_-6px_rgba(240,78,54,0.7)]">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} className="size-5">
          <path d="M9 17h6M10 20h4" strokeLinecap="round" />
          <path
            d="M12 3a6 6 0 0 0-3.5 10.9c.5.4.8 1 .8 1.6h5.4c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3Z"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex items-baseline gap-1.5">
        <span className="font-display text-[1.0625rem] font-bold tracking-tight text-ink-900">
          CODE<span className="text-brand-600">SOCIALS</span>
        </span>
        <span className="rounded-md bg-ink-900/5 px-1.5 py-0.5 font-display text-[0.65rem] font-semibold tracking-widest text-ink-500 uppercase">
          Docs
        </span>
      </span>
    </Link>
  );
}
