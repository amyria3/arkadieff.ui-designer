import "./globals.css";

import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { site } from "@/content/site";

const montserrat = localFont({
  src: [
    {
      path: "./fonts/montserrat-latin-wght-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/montserrat-latin-wght-italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-montserrat",
});
const hostGrotesk = localFont({
  src: "./fonts/host-grotesk-latin-wght-normal.woff2",
  weight: "300 800",
  variable: "--font-host-grotesk",
});
const bricolage = localFont({
  src: "./fonts/bricolage-grotesque-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-bricolage",
});
const oswald = localFont({
  src: "./fonts/oswald-latin-wght-normal.woff2",
  weight: "200 700",
  variable: "--font-oswald",
});
const darker = localFont({
  src: "./fonts/darker-grotesque-latin-wght-normal.woff2",
  weight: "300 900",
  variable: "--font-darker",
});

/** Nur für den Namen auf der Splash-Seite: Sporting Grotesque von Lucas Le Bihan (Velvetyne, freie Lizenz) */
const title = localFont({
  src: "./fonts/sporting-grotesque-bold.woff2",
  weight: "700",
  variable: "--font-title",
});

/** Nur für die Sprechblase neben dem Foto */
const hand = localFont({
  src: "./fonts/covered-by-your-grace-latin-400-normal.woff2",
  variable: "--font-hand",
});

/** Nur für die handgeschriebenen Ziffern auf der Seite Soft Landing */
const digits = localFont({
  src: "./fonts/nanum-pen-script-latin-400-normal.woff2",
  variable: "--font-digits",
});

/** Nur für die Seite CNTRL */
const ubuntu = localFont({
  src: [
    { path: "./fonts/ubuntu-latin-300-normal.woff2", weight: "300" },
    { path: "./fonts/ubuntu-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/ubuntu-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-ubuntu",
});
const inconsolata = localFont({
  src: "./fonts/inconsolata-latin-wght-normal.woff2",
  weight: "200 900",
  variable: "--font-inconsolata",
});

/** Schrift der App KiezCoins, nur für ihre Seite */
const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
});

/** Runde Schrift, nur für die Seite „Noise“ */
const zenMaru = localFont({
  src: [
    { path: "./fonts/zen-maru-gothic-latin-300-normal.woff2", weight: "300" },
    { path: "./fonts/zen-maru-gothic-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/zen-maru-gothic-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-zen-maru",
});

const fonts = [
  montserrat,
  hostGrotesk,
  bricolage,
  title,
  oswald,
  darker,
  hand,
  digits,
  ubuntu,
  inconsolata,
  spaceGrotesk,
  zenMaru,
]
  .map((font) => font.variable)
  .join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  /** Jede Seite nennt ihre eigene Adresse als die gültige, auch wenn sie über vercel.app aufgerufen wird. */
  alternates: { canonical: "./" },
  /** Bestätigung für die Google Search Console (Konto m.arkadieff@gmail.com). Nicht entfernen. */
  verification: { google: "1OxBXtVPu9dJrRAuJU8AaXzFXjyiJpxA7pIfHgsiRlg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fonts} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
