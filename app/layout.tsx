import type { Metadata } from "next";
import "@fontsource-variable/geist/wght.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manuel Graterol | Telecommunications Engineer",
  description: "Manuel Graterol’s experience in satellite network support, telecommunications engineering and academic cybersecurity.",
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
