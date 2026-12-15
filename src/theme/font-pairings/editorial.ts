import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";

/**
 * Editorial pairing (default): Cormorant Garamond headings + Plus Jakarta Sans body.
 * Suited for fine jewellery, bridal boutiques, luxury decor, artisanal fashion.
 */
export const fontBody = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--wt-font-body",
});

export const fontHeading = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  variable: "--wt-font-heading",
});

export const fontVariables = `${fontBody.variable} ${fontHeading.variable}`;
