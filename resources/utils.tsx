import { Montserrat, Quicksand } from "next/font/google";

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
  