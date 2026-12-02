import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { ScrollBridge } from "@/components/motion/ScrollBridge";
import { site } from "@/lib/site-data";
import "./globals.css";

/* Serif for headlines — serious cadastru office tone */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

/* Sans for body copy — excellent Romanian diacritics support */
const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.brand} · Cadastru și intabulare Teleorman`,
    template: `%s · ${site.brand}`,
  },
  description: site.description,
  metadataBase: new URL("https://cadastru-popescu.ro"),
  openGraph: {
    title: `${site.brand} · Cadastru și intabulare Teleorman`,
    description: site.description,
    locale: "ro_RO",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body
        className={`${fraunces.variable} ${sourceSans.variable} min-h-screen antialiased`}
      >
        <ScrollBridge />
        <Header />
        <main id="continut">{children}</main>
        <Footer />
        <FloatingContact />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
