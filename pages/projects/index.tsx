import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Play } from "lucide-react";
import React, { useState } from "react";
import { mont } from "../about";

const sList = [
  "Cr-cycle Real Estate CRM",
  "Le_Cadance E-commerce",
  "Mutual Video Application",
  "Subscription Application",
];

function Projects() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className=" h-screen flex flex-col-reverse lg:flex-row items-center p-3 lg:px-6">
      <SideList />
      {/* ============ large screens */}
      <div className=" flex-1 flex flex-col justify-center bor ">
        <div className="w-[95%] flex flex-col items-end ">
          {/* btns */}
          <div className="flex gap-1 min-w-[200px] ">
            <div className={style}>Enterprise</div>
            {/* <Separator orientation="horizontal"  className="w-2" /> */}
            <div className={style}>Hackathon</div>
            {/* <Separator orientation="horizontal" /> */}
            <div className={style}>Landing Pages</div>
          </div>

          {/* prev/next */}
          <div></div>
        </div>

        {/* each */}
        <div className="w-[90%] h-[300px] lg:h-[500px] lg:ml-10 mt-2  ">
          {!isOpen && (
            <div className="w-full shrink-0 h-[480px] relative rounded-sm flex flex-col gap-2 ">
              <div
                className=" w-full h-full rounded "
                style={{
                  background: "rgba(9, 15, 21, .3)",
                  boxShadow: "0 0 20px rgba(9, 15, 21, .7)",
                  border: "1px solid rgba(255, 255, 255, .06)",
                  padding: "15px",
                  borderRadius: "10px",
                  fontSize: "11px",
                  color: "rgba(255,255,255,.8)",
                  fontWeight: 600,
                }}
              >


               <h6>01</h6>
               <h3 className={` ${mont.variable} font-[family-name:var(--font-mont)] leading-16 mt-20 text-[60px] tracking-wider  w-[80%] h-fit  opacity-60 `}>{sList[0]}</h3>
              </div>
              <div
                onClick={() => setIsOpen(true)}
                // style={{
                //   backgroundColor: "rgba(96, 71, 10, 0.05)",
                //   borderBottom: "1px solid rgba(255,255,255, .04)",
                //   boxShadow: "0 0 10px rgba(9, 15, 21, .7)",
                // }}
                className="h-10 absolute top-2 left-2 flex items-center px-2"
              >
                {/* {item} */}
              </div>
              <div
                // onClick={() => setIsOpen(true)}
                // style={{
                //   backgroundColor: "rgba(96, 71, 10, 0.05)",
                //   borderBottom: "1px solid rgba(255,255,255, .04)",
                //   boxShadow: "0 0 10px rgba(9, 15, 21, .7)",
                // }}
                className="h-10 absolute bottom-2 left-2 flex items-center px-2"
              >
                <button className=" h-8 w-8 mr-2 cursor-pointer flex justify-center items-center rounded-full border border-zinc-500">
                  <Play className=" text-zinc-500 h-5 w-4" />
                </button>
                <div> Demo</div>
              </div>
            </div>
          )}

          {/* item details */}
          {isOpen && (
            <div className="w-full h-full ">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink
                    // href="/"
                    >
                      Projects
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink>Enterprise</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink>CRM</BreadcrumbLink>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          )}
        </div>
      </div>

    
    </div>
  );
}

export default Projects;

export const style = "h-8 lg:h-10 flex items-center px-3  ";

const SideList = () => {
  return (
    <div className="w-fit py-2 flex lg:flex-col items-center gap-3 ">
      <Line2 />
      {sList?.map((item, i) => {
        return <Box2 />;
      })}
      <Line2 />
    </div>
  );
};

const Box2 = () => {
  return (
    <div
      style={{
        backgroundColor: "rgba(30, 115, 190, 0.01)",
        boxShadow: "0 10px 40px rgba(9, 15, 21, 0.60)",
      }}
      className="h-[80px] w-[80px] lg:h-[100px] lg:w-[180px] rounded-md border border-zinc-500 opacity-25"
    ></div>
  );
};

const Line2 = () => {
  return <div className="h-[60px] w-[1.8px] rounded-2xl bg-[#f5f5f517]"></div>;
};
