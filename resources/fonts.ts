import {
  Didact_Gothic,
  DM_Mono,
  DM_Sans,
  Manrope,
  Marcellus,
  Montserrat,
  Oswald,
  Poppins,
  Quicksand,
  Taviraj,
  Urbanist,
} from "next/font/google";

export const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

export const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
});

export const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
});

export const taviraj = Taviraj({
  variable: "--font-taviraj",
  weight: "500",
  subsets: ["latin", "latin-ext"],
});

export const marcellus = Marcellus({
  variable: "--font-marcellus",
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

export const poppins = Poppins({
  variable: "--font-poppins",
  weight: "500",
  subsets: ["latin", "latin-ext"],
});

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

export const didact = Didact_Gothic({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-didact",
  weight: ["400"],
});
