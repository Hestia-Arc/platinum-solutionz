import { Metadata } from "next";
import React from "react";
import "../styles/globals.css";
import Header from "./(main)/_components/header";

const title = "Platinum Solutnz | Software Developer";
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
        className={` bg-p-dark-600 min-w-[320px] max-w-[1440px] mx-auto overflow-hidden h-screen 2xl:h-[700px] flex flex-col antialiased`}
      >
        <main className=" h-[88vh]">{children}</main>
        <Header />
      </body>
    </html>
  );
}

export default RootLayout;
