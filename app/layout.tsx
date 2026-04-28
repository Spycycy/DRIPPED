import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Dripped Africa — Fresh Footwear & Fits in Accra",
  description: "Accra's freshest footwear destination. Slides, sneakers and street-ready fits delivered same day across Accra. Shop the drip.",
  keywords: "shoes accra, slides ghana, sneakers accra, footwear ghana, fashion accra, streetwear ghana",
  openGraph: {
    title: "Dripped Africa",
    description: "Accra's freshest footwear. Shop slides, sneakers & more.",
    url: "https://dripped.africa",
    siteName: "Dripped Africa",
    locale: "en_GH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dripped Africa",
    description: "Accra's freshest footwear. Shop slides, sneakers & more.",
  },
  robots: "index, follow",
  metadataBase: new URL("https://dripped.africa"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
