import { Baloo_2, Quicksand } from "next/font/google";

export const fontHeading = Baloo_2({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--wt-font-heading",
  display: "swap",
});

export const fontBody = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--wt-font-body",
  display: "swap",
});

export const fontVariables = `${fontHeading.variable} ${fontBody.variable}`;
