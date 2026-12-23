import { Libre_Bodoni, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";

export const secondaryFont = localFont({
  src: [
    {
      path: "../public/fonts/lato/Lato-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/lato/Lato-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/lato/Lato-Italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/lato/Lato-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-secondary",
  display: "swap",
});

export const bodoniFont = Libre_Bodoni({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-bodoni",
  display: "swap",
});

export const playfairFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});
