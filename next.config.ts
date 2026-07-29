import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `.mdx` files are imported from `content/`, not routed directly, but keeping
  // the extension registered lets us drop an MDX page into `app/` if needed.
  pageExtensions: ["ts", "tsx", "mdx"],
};

// Turbopack is the default compiler in Next 16, so remark/rehype plugins have to
// be referenced by name (functions can't be passed across the Rust boundary).
const withMDX = createMDX({
  options: {
    remarkPlugins: [
      // Strips the YAML frontmatter out of the rendered output. The same
      // frontmatter is read separately by `lib/docs.ts` for listings/search.
      "remark-frontmatter",
      "remark-gfm",
      // Lifts a lone image out of its paragraph so `<figure>` isn't nested
      // inside a `<p>`, which browsers would otherwise split apart.
      "remark-unwrap-images",
    ],
    rehypePlugins: [
      "rehype-slug",
      ["rehype-pretty-code", { theme: "github-dark", keepBackground: true }],
    ],
  },
});

export default withMDX(nextConfig);
