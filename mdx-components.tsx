import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";

import { Callout } from "@/components/callout";
import { Embed, YouTube } from "@/components/mdx/embed";
import { Figure, MdxImage } from "@/components/mdx/figure";
import { Video } from "@/components/mdx/video";

/** Wraps heading text in a self-link. Ids come from `rehype-slug`. */
function heading(Tag: "h2" | "h3" | "h4") {
  return function Heading({ id, children, ...props }: ComponentPropsWithoutRef<"h2">) {
    return (
      <Tag id={id} {...props}>
        {id ? (
          <a href={`#${id}`} className="heading-anchor">
            {children}
          </a>
        ) : (
          children
        )}
      </Tag>
    );
  };
}

const components = {
  h2: heading("h2"),
  h3: heading("h3"),
  h4: heading("h4"),

  // Internal links go through next/link for client-side navigation.
  a: ({ href = "", ...props }: ComponentPropsWithoutRef<"a">) =>
    href.startsWith("/") ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} target="_blank" rel="noreferrer" {...props} />
    ),

  // Markdown images become optimised, optionally captioned figures.
  img: MdxImage,

  // Components below are available in every `.mdx` file without importing them.
  Callout,
  Figure,
  Video,
  Embed,
  YouTube,
} satisfies MDXComponents;

// Next 16: `useMDXComponents` takes no arguments.
export function useMDXComponents(): MDXComponents {
  return components;
}
