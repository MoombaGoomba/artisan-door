import type { Metadata } from "next";
import { Cormorant_Garamond, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";
import { SchemaMarkup } from "@/components/SchemaMarkup";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Artisan Door Co. | Premium Garage Doors Cincinnati, Mason, Montgomery OH",
  description:
    "Premium garage door installation and repair in Mason, Montgomery, Indian Hill, and Cincinnati. Same-day quotes. 1-hour response. Family owned. Call (513) 202-4719.",
  metadataBase: new URL("https://artisandoorco.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Artisan Door Co.",
  },
  verification: {
    google: "GOOGLE_SEARCH_CONSOLE_VERIFICATION_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${barlow.variable}`}>
      <head>
        <SchemaMarkup />
        {/* GA4 Placeholder */}
        {/* <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" /> */}
      </head>
      <body className="font-body antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}
