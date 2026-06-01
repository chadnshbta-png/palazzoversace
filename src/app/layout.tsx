import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  preload: true,
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Palazzo Versace Dubai — An Experience Beyond Imagination",
  description:
    "Palazzo Versace Dubai — The world's first fashion-branded hotel. 215 rooms and suites of Italian elegance on Dubai Creek. Where opulence meets artistry.",
  keywords:
    "Palazzo Versace Dubai, luxury hotel Dubai, fashion hotel, Italian luxury, Dubai Creek hotel, 5 star hotel Dubai",
  openGraph: {
    title: "Palazzo Versace Dubai",
    description: "Where Italian Elegance Meets Dubai Opulence",
    type: "website",
    locale: "en_AE",
    siteName: "Palazzo Versace Dubai",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable}`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0a0a" />
        <link
          rel="preload"
          href="/logo/PalazzoVersaceDubai_id01WnOJwe_2.svg"
          as="image"
        />
        <link
          rel="preload"
          href="/logo/palazzo-versace-logo-simple.svg"
          as="image"
        />
      </head>
      <body
        className="film-grain"
        style={{
          background: "var(--color-bg)",
          color: "var(--color-text)",
          overflowX: "hidden",
        }}
      >
        {children}
      </body>
    </html>
  );
}
