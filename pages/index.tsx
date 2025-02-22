import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div
      className={`${geistSans.variable} ${geistMono.variable} h-screen ] flex font-[family-name:var(--font-geist-sans)]`}
    >
     <div>home</div>

      {/* <Button variant="default">Button</Button> */}
    </div>
  );
}
