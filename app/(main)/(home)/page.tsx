import { Metadata } from "next";

// &apos; = '
// &lsquo; =
// &#39; =
// &rsquo; =

export const metadata: Metadata = {
  title: "Home - Platinum Solutnz",
  description: "Esther's Portfolio",
};

export default function Home() {
  return (
    <div className={` h-full w-full bg-p-dark-600 flex flex-col px-3 md:px-24`}>
      <div className="absolute top-0 bottom-0 left-10 md:left-24 bg-primary/60 w-[2px]"></div>

      <div className="flex flex-col">
        {/* t */}
        <div className="relative pt-10 md:pt-20 flex justify-end">
          <div className="absolute top-0 bottom-0 right-0 bg-primary/20 w-[60px] md:w-[100px]"></div>

          <p className={`cbase-text w-[80%] md:w-[40%] `}>
            I specialize in developing websites and web applications that bridge
            the gap between complex human needs and technological solutions.
          </p>
        </div>

        {/* b */}
        <div className="mt-20 bg-p-dark-600 p-2 ml-[-20px] z-[999999999]">
          <div className=" flex gap-[4px]">
            <h2
              className={`  text-[#f2f2f2] font-marcellus text-[45px] md:text-[75px] capitalize font-bold leading-tight -tracking-wide `}
            >
              Software
            </h2>
            <div className="mt-[62px] w-3 h-3 bg-primary"></div>
          </div>

          {/* <h4 className=" font-mont text-md tracking-wider uppercase">
              Hello, I&apos;m
            </h4>
            <h2
              className={` text-2xl  font-marcellus font-bold uppercase text-[#6B8748] mt-2 mb-4 `}
            >
              Esther
            </h2> */}

          <div className=" flex flex-col gap-8">
            <div className="r-wrapper w-fit h-[120px] overflow-hidden flex items-center justify-center">
              <ul className="r-words text-[#f2f2f2] font-oswald text-[45px] md:text-[75px] capitalize font-semibold leading-tight -tracking-wide">
                <li>Development</li>
                <li>Frontend</li>
                <li>Backend</li>
                <li>Engineering</li>
              </ul>
            </div>
          </div>
        </div>

        {/* <a
            href="https://wa.me/2348139396434"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              className="w-fit px-6 uppercase border-cyan-800 bg-transparent text-[12px] font-light rounded-xs mt-10"
            >
              get in touch
            </Button>
          </a> */}

        {/* masking */}
        {/* <div className=" w-[35%] h-full flex flex-col gap-8">
          
          <div className="border border-t-0 border-l-0 h-[320px]">
            <div className="w-full h-[100px] rounded-br-full rounded-tr-full border border-l-0"></div>
            <div className="w-[70%] mt-3 h-[100px] rounded-br-full rounded-tr-full border border-l-0"></div>

          </div> */}

        {/*  */}
        {/* 
        </div> */}
      </div>
    </div>
  );
}
