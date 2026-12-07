import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/content/data";

const desc = "Rene Bosire is a data scientist working on machine learning and applied AI in Nairobi, Kenya. Evidence-first data and ML systems, with the limits stated.";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Rene Bosire, data science and machine learning", template: "%s | Rene Bosire" },
  description: desc,
  openGraph: { title: "Rene Bosire, data science and machine learning", description: desc, images: ["/rene.jpg"], type: "website" },
  viewport: undefined,
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" } as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = { "@context": "https://schema.org", "@type": "Person", name: site.fullName, url: site.url, jobTitle: "Data scientist", telephone: site.phoneTel, address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" }, sameAs: Object.values(site.links) };
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Commissioner:wght@400;500;600&family=Fraunces:opsz,wght@9..144,400;9..144,500&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}" }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        {children}
      </body>
    </html>
  );
}
