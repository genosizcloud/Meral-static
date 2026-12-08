import { Syne } from "next/font/google";
import localFont from "next/font/local";

export const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-syne",
  display: "swap",
});

export const manrope = localFont({
  src: [
    {
      path: "../../public/fonts/manrope-variable.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});
