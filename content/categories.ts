/**
 * Categories map 1:1 to the folders inside `content/`.
 *
 * To add a category: create `content/<slug>/` and add an entry here.
 * A folder without an entry still works — it falls back to a title derived
 * from the folder name — but it will sort last and have no description.
 */

export type CategoryIcon = "plugin" | "app" | "website" | "rocket" | "book";

export type CategoryConfig = {
  /** Folder name inside `content/`, also the URL segment. */
  slug: string;
  title: string;
  /** Short line shown on cards and the category header. */
  description: string;
  icon: CategoryIcon;
  /** Lower sorts first on the home page and sidebar. */
  order: number;
};

export const categories: CategoryConfig[] = [
  {
    slug: "getting-started",
    title: "Getting Started",
    description:
      "Start here — how these docs are organised and how to get help with any CodeSocials product.",
    icon: "rocket",
    order: 1,
  },
  {
    slug: "wordpress-plugins",
    title: "WordPress Plugins",
    description:
      "Installation, configuration and troubleshooting guides for our WordPress plugins.",
    icon: "plugin",
    order: 2,
  },
  {
    slug: "web-apps",
    title: "Web Apps",
    description:
      "Feature walkthroughs, account setup and API notes for the CodeSocials web applications.",
    icon: "app",
    order: 3,
  },
  {
    slug: "websites",
    title: "Websites",
    description:
      "Managing content, domains and deployments for websites we build and maintain.",
    icon: "website",
    order: 4,
  },
];
