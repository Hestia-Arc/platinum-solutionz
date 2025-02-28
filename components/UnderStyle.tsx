import { Cabin_Sketch, Corben, } from "next/font/google";
import React from "react";

const cabin = Cabin_Sketch({
  variable: "--font-cabin",
  weight: "700",
  subsets: ["latin"],
});

const fruktur = Corben({
  variable: "--font-fruktur",
  weight: "400",
  subsets: ["latin"],
});

function UnderStyle() {
  return (
    <div
      // style={{
      //   backgroundColor: "rgba(9, 15, 21, .3)",
      //   borderBottom: "1px solid rgba(255,255,255, .04)",
      //   boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
      // }}
      className="min-h-20 w-fit relative p-3  "
    >
      <h2 className={` ${cabin.variable} text-[150px] leading-28 opacity-40 font-[family-name:var(--font-cabin)]`}>Creative</h2>

      <div
        style={{
          background: "rgba(9, 15, 21, .3)",
          boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
          border: "1px solid rgba(255, 255, 255, .04)",
          padding: "15px",
          borderRadius: "4px",
          // fontSize: "11px",
          // color: "rgba(255,255,255,.8)",
          fontWeight: 600,
        }}
        className={` ${fruktur.variable} tracking-widest absolute bottom-[-46%] right-[2%]  px-3 py-2 text-[18px] text-cyan-600 font-[family-name:var(--font-fruktur)]`}
      >
        Frontend Developer
      </div>
    </div>
  );
}

export default UnderStyle;
