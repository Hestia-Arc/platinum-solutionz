import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  ArrowLeftSquare,
  ArrowRightSquare,
  ChevronDownCircle,
  PlayCircle,
} from "lucide-react";
import React, { useState } from "react";
// import { IProjectProps} from "@/resources/data";
import { mont } from "@/resources/utils";

function Projects() {
  const [isOpen, setIsOpen] = useState(false);
  const pl = 1;
  // const [selected, setSelected] = useState<IProjectProps>(projects[1]);

  return (
    <div className=" flex-1 flex items-center ">
      {/* <SideList selected={selected} setSelected={(v) => setSelected(v)} /> */}
      {/* ============ large screens */}
      <div className=" flex-1 flex flex-col lg:justify-center">
        {/* each */}
        <div className="w-[90%] h-[300px] lg:h-[500px] lg:ml-10 mt-2 lg:mt-4.5  ">
          {!isOpen && (
            <div className="w-full h-full shrink-0  relative rounded-sm flex flex-col gap-2 ">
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
                <h6>{pl}</h6>
                <div>
                  <h3
                    className={` ${mont.variable} font-[family-name:var(--font-mont)] leading-16 mt-5 lg:mt-20 text-[20px] lg:text-[50px] tracking-wider  w-[60%] h-fit  opacity-60 `}
                  >
                    {pl}
                  </h3>
                  <p className="text-[16px] mt-4">{pl}</p>
                </div>

                {/* demo btn */}
                <div className="h-10 absolute bottom-2 left-2 flex gap-5 items-center px-2">
                  {/* more */}
                  <div
                    onClick={() => setIsOpen(true)}
                    className=" animate-pulse"
                  >
                    {" "}
                    <ChevronDownCircle /> more
                  </div>

                  {/* demo */}
                  <div
                    // onClick={() => setIsOpen(true)}
                    // style={{
                    //   backgroundColor: "rgba(96, 71, 10, 0.05)",
                    //   borderBottom: "1px solid rgba(255,255,255, .04)",
                    //   boxShadow: "0 0 10px rgba(9, 15, 21, .7)",
                    // }}
                    className="h-10 flex items-center px-2"
                  >
                    <PlayCircle className=" opacity-40" />
                    {/* <button className=" h-8 w-8 mr-2 cursor-pointer flex justify-center items-center rounded-full border border-zinc-500">
                      <Play className=" text-zinc-500 h-5 w-4" />
                    </button> */}
                    <div> Demo</div>
                  </div>
                </div>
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
                      onClick={() => setIsOpen(false)}
                    >
                      Back
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  {/* <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink>Enterprise</BreadcrumbLink>
                  </BreadcrumbItem> */}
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

      {/*  */}
      <div className=" bg-[#131212] h-full w-[300px] py-20 px-5">
        <div className="uppercase tracking-widest text-[11px]">Enterprise</div>
        <hr className=" opacity-45 w-[50%]" />

        {/* card */}
        <div className=" relative">
          <div className=" absolute top-0 right-0 h-[180px] w-[350px] bg-[#ffffff99] mt-5"></div>
        </div>

        {/* nav */}
        <div className=" absolute bottom-5 right-10 flex items-center gap-8 h-[40px] w-[150px] mt-5">
          <ArrowLeftSquare className=" opacity-40 " />
          <ArrowRightSquare className=" opacity-40 " />
        </div>
      </div>
    </div>
  );
}

export default Projects;

export const style = "h-8 lg:h-10 flex items-center px-3  ";

// const SideList = ({
//   selected,
//   setSelected,
// }: {
//   selected: IProjectProps;
//   setSelected: React.Dispatch<React.SetStateAction<IProjectProps>>;
// }) => {
//   return (
//     <div className="w-fit py-2 flex lg:flex-col items-center gap-3 ">
//       <Line2 />
//       {projects?.map((item, i) => {
//         return (
//           <div key={i}>
//             <Box2
//               item={item}
//               index={i + 1}
//               selected={selected}
//               setSelected={setSelected}
//             />
//           </div>
//         );
//       })}
//       <Line2 />
//     </div>
//   );
// };

// const Box2 = ({
//   item,
//   index,
//   selected,
//   setSelected,
// }: {
//   item: IProjectProps;
//   index: number;
//   selected: IProjectProps;
//   setSelected: React.Dispatch<React.SetStateAction<IProjectProps>>;
// }) => {
//   return (
//     <div
//       onClick={() => setSelected(item)}
//       style={{
//         backgroundColor: "rgba(30, 115, 190, 0.01)",
//         boxShadow: "0 10px 40px rgba(9, 15, 21, 0.60)",
//       }}
//       className={`h-[80px] w-[80px] lg:h-[100px] lg:w-[180px] rounded-md flex items-center justify-center border ${
//         selected?.id === index ? "border-zinc-700" : "border-zinc-800"
//       } opacity-80`}
//     >
//       {item?.title}
//     </div>
//   );
// };

// const Line2 = () => {
//   return <div className="h-[60px] w-[1.8px] rounded-2xl bg-[#f5f5f517]"></div>;
// };

// {/* <div className="lg:w-[95%] flex flex-col lg:items-end ">
//           {/* btns */}
//           <div className="flex gap-1 min-w-[200px] ">
//             <div className={style}>Enterprise</div>
//             {/* <Separator orientation="horizontal"  className="w-2" /> */}
//             <div className={style}>Hackathon</div>
//             {/* <Separator orientation="horizontal" /> */}
//             <div className={style}>Landing Pages</div>
//           </div>

//           {/* prev/next */}
//           <div></div>
//         </div> */}
