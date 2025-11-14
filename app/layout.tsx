import { Metadata } from "next";
import React from "react";
import "../styles/globals.css";
import Header from "./(main)/_components/header";
import { GoogleAnalytics } from "@/utils/google-analytics";

const title = "Platinum Solutionz | Software Developer";
const description = "Esther's Portfolio";

export const metadata: Metadata = {
  title: title,
  description: description,
  referrer: "origin-when-cross-origin",
  keywords: [
    "Software developer",
    "Frontend developer",
    "Backend developer",
    "Javascript/Typescript",
    "React.js",
    "React-Natve",
    "Next.js",
    "TailwindCSS",
    "Tanstack-Query",
  ],
  metadataBase: new URL("https://platinum-solutionz.vercel.app"),
  //   openGraph: {
  //     title: title,
  //     description: description,
  //     images: "/opengraph-image.png",
  //     locale: "en_US",
  //     type: "website",
  //   },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`h-screen flex  min-w-[320px] max-w-[1440px] mx-auto 2xl:h-[700px] antialiased`}
      >
        <GoogleAnalytics gaId="G-FG962JDMZP" />

        <div className=" h-screen w-full bg-p-dark-600 flex flex-col">
          <main className=" h-full w-full overflow-y-auto">{children}</main>
          <div className="fixed bottom-0 right-0 left-0 z-[999999]">
            <Header />
          </div>
        </div>
      </body>
    </html>
  );
}

export default RootLayout;
