import { Inter, Playfair_Display } from "next/font/google";

/**
 * Modern Serif pairing: Playfair Display headings + Inter body.
 * Suited for watches, eyewear, furniture, bookstores, gourmet mithai & gifting.
 */
export const fontBody = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--wt-font-body",
});

export const fontHeading = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  variable: "--wt-font-heading",
});

export const fontVariables = `${fontBody.variable} ${fontHeading.variable}`;
