import type { Metadata } from "next";
import "@fontsource-variable/geist/wght.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import { site } from "./site";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: `${site.name} | ${site.specialty}`,
  description: site.description,
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
