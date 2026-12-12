import type { Metadata } from "next";

export const site = {
  origin: "https://manuelings.github.io/",
  name: "Manuel Graterol",
  specialty: "Cybersecurity & Telecommunications Engineering",
  description: "Manuel Graterol’s cybersecurity internship, satellite network support experience, and academic case studies in vulnerability assessment, digital forensics, and incident response.",
} as const;

export const catalogPath = "/projects/";

export function projectPath(slug: string) {
  return `${catalogPath}${slug}/`;
}

export function siteUrl(pathname: string) {
  return new URL(pathname, site.origin).href;
}

export function pageMetadata(pathname: string, title: string, description: string): Metadata {
  const url = siteUrl(pathname);
  const image = {
    url: siteUrl("/social-preview.png"),
    width: 1200,
    height: 630,
    alt: "Manuel Graterol, Cybersecurity & Telecommunications Engineering, beside a satellite dish",
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_US", siteName: site.name, url, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
