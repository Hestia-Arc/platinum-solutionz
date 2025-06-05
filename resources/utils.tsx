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

export const Twitter_X = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="16"
      fill="gray"
      className={`bi bi-twitter-x fill-[#6B8748] lg:fill-gray-500`}
      viewBox="0 0 16 16"
    >
      <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
    </svg>
  );
};
