import React from "react";
import localFont from 'next/font/local'
import { mont } from "@/resources/utils";

export const myFont = localFont({ src: '../resources/my-font.ttf' })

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
      <h2 className={` ${myFont.className} text-[150px] leading-28 opacity-60 font-[family-name:var(--font-cabin)]`}>Creative</h2>

      <div
        style={{
          background: "rgba(9, 15, 21, .3)",
          boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
          // border: "1px solid rgba(255, 255, 255, .04)",
          padding: "15px",
          borderRadius: "4px",
          // fontSize: "11px",
          // color: "rgba(255,255,255,.8)",
          fontWeight: 600,
        }}        
        className={`${mont.variable} font-[family-name:var(--font-mont)] leading-10  text-[30px] tracking-widest  absolute bottom-[-46%] right-[2%]  px-3 py-2 text-cyan-600 `}
      >
        Frontend Developer
      </div>
    </div>
  );
}

export default UnderStyle;
