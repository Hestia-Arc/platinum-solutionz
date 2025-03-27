import { didact, oswald } from "@/resources/utils";
import { Button } from "@/components/ui/button";


// &apos; = '
// &lsquo; =
// &#39; =
// &rsquo; =

export default function Home() {
  return (
    <div
      className={` ${oswald.className} font-[family-name:var(--font-oswald)] h-screen relative p-4 lg:py-10 lg:px-40 flex `}
    >
      <div className="relative h-full w-full flex items-center ">
        {/* text */}
        <div className=" min-w-[300px] flex flex-col  ">
          <h2
            className={` text-[#997e24] text-[38px] lg:text-[56px] uppercase font-normal leading-tight tracking-widest `}
          >
            Hello, I&apos;m Esther
            {/* Simplify complex needs <br /> with high-performance applications */}
          </h2>
          <h2
            className={` text-[#f2f2f2] text-[22px] lg:text-[36px] uppercase font-normal leading-tight tracking-widest `}
          >
            Front-end developer
          </h2>
          <p
            className={`${didact.className} font-[family-name:var(--font-didact)] text-[#f2f2f2] w-full lg:w-[56%] mt-5 text-[14px] lg:text-[16px] tracking-wide leading-5`}
          >
            I specialize in developing applications that bridge the gap between
            complex human needs and technological solutions. By focusing on
            performance and user experience, I create tools that are both
            powerful and intuitive, making complex tasks simpler and more
            efficient.
          </p>
          <Button variant="outline" className="w-fit px-6 uppercase border-cyan-800 bg-transparent text-[12px] font-light rounded-xs mt-10">
            get in touch
          </Button>
        </div>

        {/* masking */}
        {/* <div className=" w-[35%] h-full flex flex-col gap-8">
          
          <div className="border border-t-0 border-l-0 h-[320px]">
            <div className="w-full h-[100px] rounded-br-full rounded-tr-full border border-l-0"></div>
            <div className="w-[70%] mt-3 h-[100px] rounded-br-full rounded-tr-full border border-l-0"></div>

          </div> */}

        {/*  */}
        {/* <div className="flex gap-3">
            {[{tag: "plan", color: "#B12930"},{tag: "Analysis", color: "#283E6B"}, {tag: "design", color: "#0094DB"},{tag: "implement", color: "#0B9E8A"}, {tag: "testing", color: "#EBB717"},{tag: "maintenance", color: "#EF8201"}].map((item, i) => {
              return(
                <div key={i} style={{backgroundColor: item?.color}} className={` p-1 px-2 uppercase text-[11px] rounded-xs`}>{item.tag}</div>
              )
            })}
          </div>
        </div> */}
      </div>
    </div>
  );
}

//  {/* <div>
//         <h6>Welcome &sbquo; </h6>
//         <h4 className=" text-title tracking-tight mt-2">Comprehensive Q</h4>

//         <h4 className=" text-title mt-2">I&apos;m Platinum_Hestia</h4>
//         </div>

//         */}
