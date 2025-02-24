import { Geist, Geist_Mono } from "next/font/google";
import { style } from "./projects";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// &apos; = '
// &lsquo; = 
// &#39; = 
// &rsquo; =

export default function Home() {
  return (
    <div
      className={`${geistSans.variable} ${geistMono.variable} h-screen p-4 lg:py-16 lg:px-10 flex font-[family-name:var(--font-geist-sans)]`}
    >
      <div className="flex flex-col justify-center gap-3">
        <h6>Welcome &sbquo; </h6>
        <h4 className=" text-title">I&apos;m Platinum_Hestia</h4>
        <div
          style={{
            backgroundColor: "rgba(130, 36, 227, 0.04)",
            borderBottom: "1px solid rgba(255,255,255, .04)",
            boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
          }}
          className={style}
        >
          Creative Frontend Developer
        </div>
      </div>
    </div>
  );
}
