import {
  Montserrat,
  Quicksand,
  Urbanist,
  Oswald,
  Didact_Gothic,
} from "next/font/google";

export const mont = Montserrat({
  variable: "--font-mont",
  weight: "700",
  subsets: ["latin"],
});

export const quicksand = Quicksand({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sand",
  weight: ["300", "400", "500", "600", "700"],
});

export const urbanist = Urbanist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-urban",
  weight: ["300", "400", "500", "600", "700"],
});

export const oswald = Oswald({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-oswald",
  weight: ["300", "400", "500", "600", "700"],
});
// 'Didact Gothic', sans-serif

export const didact = Didact_Gothic({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-didact",
  weight: ["400"],
});


// colors
export const primaryColor = "#6B8748"; //#937e24
