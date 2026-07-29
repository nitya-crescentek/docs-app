export const site = {
  name: "CodeSocials Docs",
  shortName: "Docs",
  description:
    "Guides, tutorials and reference documentation for CodeSocials WordPress plugins, web apps and websites.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://docs.codesocials.com",
  mainSite: "https://codesocials.com",
  nav: [
    { label: "All Docs", href: "/docs" },
    { label: "Products", href: "/#products" },
    // { label: "Main Site", href: "https://codesocials.com", external: true },
  ],
  footerLinks: [
    {
      title: "Documentation",
      links: [
        { label: "All docs", href: "/docs" },
        { label: "Getting started", href: "/docs/getting-started/welcome" },
      ],
    },
    {
      title: "CodeSocials",
      links: [
        { label: "Services", href: "https://codesocials.com/#services", external: true },
        { label: "Pricing", href: "https://codesocials.com/#pricing", external: true },
        { label: "Projects", href: "https://codesocials.com/#projects", external: true },
        { label: "Contact us", href: "https://codesocials.com/#contact", external: true },
      ],
    },
  ],
} as const;
