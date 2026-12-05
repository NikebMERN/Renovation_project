import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Providers } from "@/components/Providers";
import { site } from "@/data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "The Samuel Solution handles remodeling, repairs, and renovations across the San Francisco Bay Area. Call Samuel Gebremeskel at 415-940-1598.";

export const metadata: Metadata = {
  metadataBase: new URL(site.website),
  title: {
    default: "The Samuel Solution | Remodeling & Renovations",
    template: "%s | The Samuel Solution",
  },
  description,
  openGraph: {
    title: "The Samuel Solution | Remodeling & Renovations",
    description,
    url: site.website,
    siteName: site.brand.fullName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Samuel Solution | Remodeling & Renovations",
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.brand.fullName,
  url: site.website,
  telephone: "+1-415-940-1598",
  description,
  founder: {
    "@type": "Person",
    name: site.owner,
  },
  areaServed: "San Francisco Bay Area",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="texture-overlay flex min-h-full flex-col bg-charcoal font-sans text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[80] focus:rounded-md focus:bg-gold focus:px-4 focus:py-2 focus:text-charcoal"
        >
          Skip to content
        </a>
        <Providers>
          <Navbar />
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer />
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
