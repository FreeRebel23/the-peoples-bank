import type { Metadata } from "next";
import { Footer, Header } from "@/components/site";
import { absolute, name, origin, path } from "@/lib/site";
import "./design-tokens.css";
import "./global.css";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: name, template: "%s | The Peoples Bank" },
  icons: { icon: path("/mark.svg") },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url: absolute("/"),
    inLanguage: "de-DE",
    description: "Öffentliches Demo-Projekt einer fiktiven digitalen deutschen Genossenschaftsbank.",
  };
  return (
    <html lang="de">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }} />
        <Header />
        <main id="inhalt" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
