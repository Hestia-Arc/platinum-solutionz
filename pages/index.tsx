import Image from "next/image";
import homeBg from "../public/w-frame01.png"
import { quicksand } from "@/resources/utils";


// &apos; = '
// &lsquo; =
// &#39; =
// &rsquo; =

export default function Home() {
  return (
    <div
      className={`${quicksand.className} font-[family-name:var(--font-sand)]  h-screen relative p-4 lg:py-24 lg:px-24 flex `}
    >
      


      <div className="relative flex flex-col justify-center gap-8 h-full w-full">
       {/* image */}
       {/* <div className=" opacity-25 border">
       <Image
        src={homeBg}
        alt="home-blueprint"
        // width={500}
        className="!h-[50%] !w-[30%] "
        layout="responsive"
      /> */}
       {/* </div> */}
       

       {/* text */}
        <div className="absolute bottom-0 right-0 h-[200px] min-w-[300px] flex flex-col items-end">
        <h2 className="text-[#f2f2f2] text-[60px] capitalize  leading-tight">
            Creative 
          </h2>
          <h3 className="text-[#f2f2f2] text-[24px] tracking-wider leading-5">
            Frontend Developer
          </h3>
        </div>
        {/* <div>
        <h6>Welcome &sbquo; </h6>
        <h4 className=" text-title tracking-tight mt-2">Comprehensive Q</h4>

        <h4 className=" text-title mt-2">I&apos;m Platinum_Hestia</h4>
        </div>
        
        <UnderStyle />
        <SvgChain /> */}
        {/* <div
          style={{
            backgroundColor: "rgba(130, 36, 227, 0.04)",
            borderBottom: "1px solid rgba(255,255,255, .04)",
            boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
          }}
          className={style}
        >
          Creative Frontend Developer
        </div> */}
      </div>
    </div>
  );
}
