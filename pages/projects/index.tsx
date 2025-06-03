import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  ChevronDownCircle,
  ChevronLeft,
  ChevronRight,
  PlayCircle,
} from "lucide-react";
import React, { useEffect, useState } from "react";
// import { IProjectProps} from "@/resources/data";
import { mont } from "@/resources/utils";
import { projects as initialProjects } from "@/resources/data";

function Projects() {
  const [isOpen, setIsOpen] = useState(false);
  const [projectList, setProjectList] = useState(initialProjects);
  const [popped, setPopped] = useState<typeof initialProjects>([]);
  // const [selected, setSelected] = useState<IProjectProps>(projects[1]);

  useEffect(() => {
    if (projectList.length > 0) {
      const newList = [...projectList];
      const removed = newList.pop();
      setProjectList(newList);
      if (removed) setPopped([removed]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className=" relative flex-1 flex flex-col justify-between lg:flex-row lg:items-center overflow-y-hidden ">
      {/* ========= side-list */}
      <div className="hidden lg:block h-full w-[250px] mt-28">
        <div className="h-[500px] relative flex pt-4 pl-5">
          <div className=" absolute top-0 -left-3 bottom-0  w-[50px] border border-stone-800 "></div>
          <div className=" flex flex-col gap-3 bg-[#242424] p-3 rounded-md h-full w-full overflow-y-auto">
            {projectList?.map((item, i) => (
              <div
                key={i}
                className=" w-[180px] px-2 py-3 bg-[#997e24] rounded-xs text-[16px]"
              >
                {item?.title}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============ large screens */}
      <div className="hidden lg:block flex-1 h-full relative mt-28 z-[99999999] ">
        {/* each */}
        {popped?.map((item, i) => {
          return (
            <div
              key={i}
              className={` absolute top-0 ${
                i === 0
                  ? "right-10"
                  : i === 1
                  ? "right-20"
                  : i === 2
                  ? "right-30"
                  : i === 3
                  ? "right-40"
                  : ""
              }  w-[74%] h-[300px] lg:h-[500px] lg:ml-10  `}
            >
              {!isOpen && (
                <div className="w-full h-full shrink-0 relative flex  ">
                  <div className=" w-[500px] bg-[#181616] pt-2 pb-8 px-6 flex flex-col justify-between">
                    <div className=" flex justify-end">
                      <h6 className="text-[40px] opacity-20 font-light">
                        0{item.id}
                      </h6>
                    </div>
                    <div className=" w-full">
                      <div>
                        <h6 className=" text-[14px] text-[#997e24]">
                          Featured
                        </h6>
                        <h3
                          className={`  leading-16 text-[20px] uppercase lg:text-[48px] tracking-wider h-fit  `}
                        >
                          {item?.title}
                        </h3>
                      </div>

                      <p className="text-[16px] mt-3 opacity-70">
                        {item?.desc?.length > 30
                          ? item?.desc?.slice(0, 30) + "..."
                          : item?.desc}
                      </p>
                      {/* demo btn */}
                      <div className=" mt-5 flex gap-5 items-center px-2 opacity-80">
                        {/* more */}
                        <div
                          onClick={() => setIsOpen(true)}
                          className=" animate-pulse"
                        >
                          {" "}
                          <ChevronDownCircle className="  text-[#997e24]" />
                        </div>

                        {/* demo */}
                        <div
                          // onClick={() => setIsOpen(true)}
                          // style={{
                          //   backgroundColor: "rgba(96, 71, 10, 0.05)",
                          //   borderBottom: "1px solid rgba(255,255,255, .04)",
                          //   boxShadow: "0 0 10px rgba(9, 15, 21, .7)",
                          // }}
                          className="h-10 flex items-center gap-1 px-2"
                        >
                          <PlayCircle className="  text-[#997e24]" />
                          {/* <button className=" h-8 w-8 mr-2 cursor-pointer flex justify-center items-center rounded-full border border-zinc-500">
                      <Play className=" text-zinc-500 h-5 w-4" />
                    </button> */}
                          <div> Demo</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/*  */}
                  <div
                    className=" bg-[#181616] w-full h-full p-2 pl-0"
                    style={{
                      background: "rgba(9, 15, 21, .9)",
                      boxShadow: "0 0 20px rgba(9, 15, 21, .7)",
                      border: "1px solid rgba(255, 255, 255, .06)",
                      borderTopRightRadius: "10px",
                      borderBottomRightRadius: "10px",
                    }}
                  >
                    <div
                      className=" w-full h-full "
                      style={{
                        background: "rgba(9, 15, 21, .3)",
                        backgroundImage: `url(${item?.img})`,
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "cover",
                        backgroundPosition: "top right",
                        boxShadow: "0 0 20px rgba(9, 15, 21, .7)",
                        border: "1px solid rgba(255, 255, 255, .06)",
                        padding: "15px",
                        borderTopRightRadius: "10px",
                        borderBottomRightRadius: "10px",
                        fontSize: "11px",
                        color: "rgba(255,255,255,.8)",
                        fontWeight: 600,
                      }}
                    ></div>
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
          );
        })}
      </div>

      {/* mobile */}
      <div className="block lg:hidden h-[70%]  p-2 pt-10 z-[99999] ">
        {/* each */}
        {projectList?.map((item, i) => {
          return (
            <div key={i} className={`   w-full   `}>
              {!isOpen && (
                <div className="w-full h-full shrink-0 relative flex flex-col gap-4 ">
                  {/*img  */}
                  <div
                    className=" w-full h-[250px] "
                    style={{
                      background: "rgba(9, 15, 21, .3)",
                      backgroundImage: `url(${item?.img})`,
                      backgroundRepeat: "no-repeat",
                      backgroundSize: "cover",
                      backgroundPosition: "top right",
                      boxShadow: "0 0 20px rgba(9, 15, 21, .7)",
                      border: "1px solid rgba(255, 255, 255, .06)",
                      padding: "15px",
                      borderTopRightRadius: "10px",
                      borderBottomRightRadius: "10px",
                      fontSize: "11px",
                      color: "rgba(255,255,255,.8)",
                      fontWeight: 600,
                    }}
                  ></div>

                  {/* info */}
                  <div className=" w-full pt-2 px-5 flex flex-col justify-between">
                    <div className=" flex justify-end">
                      <h6 className="text-[30px] opacity-40 font-light">
                        0{item.id}
                      </h6>
                    </div>
                    <div className=" w-full">
                      <div>
                        <h6 className=" text-[14px] text-[#997e24]">
                          Featured
                        </h6>
                        <h3
                          className={` ${mont.variable} font-[family-name:var(--font-mont)] leading-12 text-[30px] uppercase tracking-wider h-fit  `}
                        >
                          {item?.title}
                        </h3>
                      </div>

                      <p className="text-[16px] opacity-70">
                        {item?.desc?.length > 30
                          ? item?.desc?.slice(0, 30) + "..."
                          : item?.desc}
                      </p>
                      {/* demo btn */}
                      <div className=" mt-3 flex gap-5 items-center px-2 opacity-80">
                        {/* more */}
                        <div
                          onClick={() => setIsOpen(true)}
                          className=" animate-pulse"
                        >
                          {" "}
                          <ChevronDownCircle className="  text-[#997e24]" />
                        </div>

                        {/* demo */}
                        <div
                          // onClick={() => setIsOpen(true)}
                          // style={{
                          //   backgroundColor: "rgba(96, 71, 10, 0.05)",
                          //   borderBottom: "1px solid rgba(255,255,255, .04)",
                          //   boxShadow: "0 0 10px rgba(9, 15, 21, .7)",
                          // }}
                          className="h-10 flex items-center gap-1 px-2"
                        >
                          <PlayCircle className="  text-[#997e24]" />
                          {/* <button className=" h-8 w-8 mr-2 cursor-pointer flex justify-center items-center rounded-full border border-zinc-500">
                      <Play className=" text-zinc-500 h-5 w-4" />
                    </button> */}
                          <div> Demo</div>
                        </div>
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
          );
        })}
      </div>

      {/* nav  */}
      <div className=" sticky bottom-0 bg-[#131212] z-[9999999999999] h-[65px] lg:h-full w-full lg:w-[50px] flex flex-col justify-end lg:pb-10">
        <div className=" flex justify-end lg:flex-col items-center gap-0.5 lg:mt-auto ">
          <button
            onClick={() => {
              if (projectList.length > 0) {
                const newList = [...projectList];
                const removed = newList.pop();
                setProjectList(newList);
                if (removed) setPopped([...popped, removed]);
              }
            }}
            className="h-[65px] lg:h-[48px] w-[68px] lg:w-full flex items-center justify-center bg-[#2b2b2b30] hover:bg-[#2b2b2b70]"
          >
            <ChevronRight className=" text-[#997e24]" />
          </button>
          <button
            onClick={() => {
              if (popped.length > 0) {
                const newPopped = [...popped];
                const restored = newPopped.pop();
                setPopped(newPopped);
                if (restored) setProjectList([...projectList, restored]);
              }
            }}
            className="h-[65px] lg:h-[48px] w-[68px] lg:w-full flex items-center justify-center bg-[#2b2b2b30] hover:bg-[#2b2b2b70]"
          >
            <ChevronLeft className=" text-[#997e24] " />
          </button>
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
