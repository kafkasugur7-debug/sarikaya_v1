import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Sarıkaya Sigorta | Kütahya Sigorta Acentesi - Trafik, Kasko, Konut, DASK",
  description:
    "Kütahya'nın güvenilir sigorta acentesi Sarıkaya Sigorta. 25 yıllık tecrübe, 34 sigorta şirketiyle anlaşmalı. Trafik, Kasko, Konut, DASK, Sağlık, Hayat sigortası ve daha fazlası için en uygun fiyat teklifi alın. Tel: 0506 506 30 01",
  keywords:
    "kütahya sigorta, sarıkaya sigorta, trafik sigortası kütahya, kasko kütahya, dask kütahya, konut sigortası, sağlık sigortası kütahya, en uygun sigorta, sigorta acentesi kütahya",
  openGraph: {
    title: "Sarıkaya Sigorta | Kütahya Sigorta Acentesi",
    description:
      "25 yıllık tecrübe ile Kütahya'nın güvenilir sigorta acentesi. 34 sigorta şirketinden en uygun fiyat teklifi alın.",
    type: "website",
    locale: "tr_TR",
    url: "https://sarikayasigorta.com",
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://sarikayasigorta.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <body className="font-body text-neutral-700 bg-white antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
