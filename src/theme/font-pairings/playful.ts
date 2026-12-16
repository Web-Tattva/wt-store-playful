import { Fredoka, Nunito } from "next/font/google";

export const fontHeading = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--wt-font-heading",
  display: "swap",
});

export const fontBody = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--wt-font-body",
  display: "swap",
});

export const fontVariables = `${fontHeading.variable} ${fontBody.variable}`;
