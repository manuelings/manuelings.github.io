import type { MetadataRoute } from "next";
import { projects } from "./projects/catalog";
import { catalogPath, projectPath, siteUrl } from "./site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", catalogPath, ...projects.map(project => projectPath(project.slug))]
    .map(pathname => ({ url: siteUrl(pathname) }));
}
