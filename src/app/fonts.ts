import { Fraunces, Figtree, IBM_Plex_Mono } from "next/font/google";

/* Tipografías del sitio, compartidas por el layout y la página 404 global. */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const fontVariables = `${fraunces.variable} ${figtree.variable} ${plexMono.variable}`;
