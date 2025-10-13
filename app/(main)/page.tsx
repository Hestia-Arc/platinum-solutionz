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
    <div className={` h-full w-full flex items-center justify-center`}>
      <div className="">
        <div className="flex flex-col ">
          <h2
            className={`  text-[#f2f2f2] font-oswald text-[75px] uppercase font-light leading-tight tracking-wider `}
          >
            Software
          </h2>

          {/* Engineering
            Frontend */}
        </div>

        <div className="flex gap-8">
          <div className="h-30 w-[30%] ml-1 mt-5 border-4 border-primary/40 rounded-xs">
            {/* <h4 className=" font-mont text-md tracking-wider uppercase">
              Hello, I&apos;m
            </h4>
            <h2
              className={` text-2xl  font-marcellus font-bold uppercase text-[#6B8748] mt-2 mb-4 `}
            >
              Esther
            </h2> */}
          </div>

          <div className=" flex flex-col gap-8">
            <div className="r-wrapper w-fit h-[120px] overflow-hidden flex items-center justify-center">
              <ul className="r-words text-[#f2f2f2] font-oswald text-[75px] uppercase font-light leading-tight tracking-wider">
                <li>Development</li>
                <li>Frontend</li>
                <li>Backend</li>
                <li>Engineering</li>
              </ul>
            </div>

            <p className={`cbase-text w-[80%] pl-1 `}>
              I specialize in developing websites and web applications that
              bridge the gap between complex human needs and technological
              solutions.
            </p>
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
