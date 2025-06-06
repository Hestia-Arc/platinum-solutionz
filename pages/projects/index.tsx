import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  ChevronLeft,
  ChevronRight,
  Link,
  PlayCircle,
} from "lucide-react";
import React, { useState } from "react";
// import { IProjectProps} from "@/resources/data";
import { projects as initialProjects } from "@/resources/data";
import { AnimatePresence, motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import { primaryColor } from "@/resources/utils";

type Project = (typeof initialProjects)[number];

function Projects() {
  const [isOpen, setIsOpen] = useState(false);
  const projectList = initialProjects;
  const [selected, setSelected] = useState<Project>(projectList[0]);

  return (
    <div className=" relative flex-1 flex flex-col justify-between lg:flex-row lg:items-center overflow-y-hidden ">
      {/* ========= side-list */}
      <div className="hidden lg:block h-full w-[235px] mt-28">
        <div className="h-[500px] relative flex pl-5">
          <div className=" absolute top-0 -left-2.5 bottom-0  w-[50px] border border-stone-800 "></div>
          <div className=" flex flex-col gap-3 bg-[#242424] p-3 rounded-md h-full w-full overflow-y-auto">
            {projectList?.map((item, i) => (
              <div
                key={i}
              style={{
                backgroundColor: selected?.id === item?.id ? primaryColor : ""
              }}
                className={` w-[180px] px-2 py-3 rounded-xs text-[16px]`}
              >
                {item?.title}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============ large screens */}
      <div className="hidden lg:block pl-14 pr-5 flex-1 h-full mt-28 z-[99999999] ">
        <div className={` w-full h-[300px] lg:h-[500px]  `}>
          {!isOpen && (
            <div className="w-full h-full shrink-0 relative flex  ">
              <div className=" w-[600px] bg-[#181616] py-5 px-6 flex flex-col justify-between">
                <div className=" flex justify-end">
                  <h6 className="text-[40px] opacity-20 font-light">
                    0{selected.id}
                  </h6>
                </div>
                <div className=" w-full">
                  <div>
                    <h6 className=" text-[14px] text-[#997e24]">Featured</h6>
                    <h3
                      className={`  leading-16 text-[20px] uppercase lg:text-[48px] tracking-wide h-fit  `}
                    >
                      {selected?.title}
                    </h3>
                  </div>

                  <p className="text-[16px] mt-3 opacity-90">
                     {selected?.desc}
                      {/* {selected?.desc?.length > 30
                        ? selected?.desc?.slice(0, 30) + "..."
                        : selected?.desc} */}
                  </p>
                  {/* demo btn */}
                  <div className=" mt-5 flex gap-4 items-center px-2 opacity-80">
                    {/* more */}
                    {/* <div
                      onClick={() => setIsOpen(true)}
                      className=" animate-pulse"
                    >
                      {" "}
                      <ChevronDownCircle className="  text-[#997e24]" />
                    </div> */}
                    <a
                      href={selected?.link}
                      target="_blank"
                      rel="noreferrer"
                      className=" flex items-center gap-1 "
                    >
                      {" "}
                      <Link color={primaryColor} className="  h-4 w-4" />
                      <p>Live</p>
                    </a>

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
                      <PlayCircle color={primaryColor} className=" h-4 w-4" />
                      {/* <button className=" h-8 w-8 mr-2 cursor-pointer flex justify-center items-center rounded-full border border-zinc-500">
                      <Play className=" text-zinc-500 h-5 w-4" />
                    </button> */}
                      <div> Demo</div>
                    </div>
                  </div>
                  <Separator className=" bg-stone-600"/>
                  <div className="bg-[#242424] w-full min-h-[50px] opacity-90 mt-2 p-3 rounded-sm">
                    {selected?.stack}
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
                    backgroundImage: `url(${selected?.img})`,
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
      </div>

      {/* mobile */}
      <div className=" h-[90%] lg:hidden flex flex-col p-2 pt-10 z-[99999] ">
        {/* <div className="w-full h-full relative flex flex-col "> */}
          {/*img  */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              className="w-full h-[220px]"
              initial={{ opacity: 0.8, scale: 1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.5, scale: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              style={{
                background: "rgba(9, 15, 21, .3)",
                backgroundImage: `url(${selected?.img})`,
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
            ></motion.div>
          </AnimatePresence>

          {/* info */}
          <div className="flex-1 pt-3 px-3 flex flex-col overflow-y-scroll ">
            <AnimatePresence mode="wait">
              {!isOpen && (
                <motion.div
                  key={selected?.id}
                  className=" w-full flex flex-col justify-between"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                >
                  <div className=" flex justify-end relative pr-8">
                    <h6 className="text-[30px] opacity-40 font-light">
                      0{selected.id}
                    </h6>
                    <div className="absolute right-0 top-0.5 text-[20px] opacity-40 font-light">
                      | 0{projectList?.length}
                    </div>
                  </div>
                  <div className=" w-full">
                    <div>
                      <h6 className=" text-[14px] text-[#997e24]">Featured</h6>
                      <h3
                        className={` leading-12 text-[30px] uppercase tracking-wider h-fit  `}
                      >
                        {selected?.title}
                      </h3>
                    </div>

                    <p className="text-[16px] opacity-90">
                      {selected?.desc}
                      {/* {selected?.desc?.length > 30
                        ? selected?.desc?.slice(0, 30) + "..."
                        : selected?.desc} */}
                    </p>
                    {/* demo btn */}
                    <div className=" mt-3 flex gap-3 items-center px-2 opacity-80">
                      {/* more */}
                      {/* <div
                        onClick={() => setIsOpen(true)}
                        className=" animate-pulse"
                      >
                        {" "}
                        <ChevronDownCircle className="  text-[#997e24] h-6 w-6" />
                      </div> */}
                       <a
                      href={selected?.link}
                      target="_blank"
                      rel="noreferrer"
                      className=" flex items-center gap-1 "
                      
                    >
                      {" "}
                      <Link color={primaryColor} className="  h-5 w-5" />
                      <p>Live</p>
                    </a>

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
                        <PlayCircle color={primaryColor} className=" h-6 w-6" />
                        {/* <button className=" h-8 w-8 mr-2 cursor-pointer flex justify-center items-center rounded-full border border-zinc-500">
                      <Play className=" text-zinc-500 h-5 w-4" />
                    </button> */}
                        <div> Demo</div>
                      </div>
                    </div>
                     <Separator className=" bg-stone-600"/>
                  <div className="bg-[#24242490] w-full min-h-[50px] opacity-90 mt-2 p-3 rounded-sm">
                    {selected?.stack}
                  </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* item details */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  key="details"
                  className="w-full pb-18 "
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 40 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  onAnimationComplete={(definition) => {
                    // Only close after exit animation
                    if (definition === "exit") setIsOpen(false);
                  }}
                >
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
                        <BreadcrumbLink>{selected?.title}</BreadcrumbLink>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>

                  <div className=" mt-1 pt-3 h-full overflow-y-scroll fade-mask">
                    <h6 className=" text-[14px] text-[#997e24]">Featured</h6>
                    <p className="text-[18px] opacity-80 mt-2">
                      {selected?.desc}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        {/* </div> */}
      </div>

      {/* nav  */}
      <div className="  bg-[#131212] h-full w-[50px] hidden lg:flex flex-col justify-end pb-10">
        <div className=" flex justify-end flex-col gap-0.5 mt-auto ">
          <button
            onClick={() => {
              const selectedIndex = projectList.findIndex(
                (item) => item.id === selected?.id
              );
              // if (selectedIndex < projectList.length - 1) {
              //   setSelected(projectList[selectedIndex + 1]);
              // }
              if (projectList.length > 0) {
                setSelected(
                  projectList[(selectedIndex + 1) % projectList.length]
                );
              }
            }}
            className="h-[48px] w-full flex items-center justify-center bg-[#2b2b2b30] hover:bg-[#2b2b2b70]"
          >
            <ChevronRight style={{
              color: primaryColor
            }} />
          </button>
          <button
            onClick={() => {
              const selectedIndex = projectList.findIndex(
                (item) => item.id === selected?.id
              );
              if (projectList.length > 0) {
                // Go to previous, or loop to last if at the start
                const prevIndex =
                  (selectedIndex - 1 + projectList.length) % projectList.length;
                setSelected(projectList[prevIndex]);
              }
            }}
            className="h-[48px] w-full flex items-center justify-center bg-[#2b2b2b30] hover:bg-[#2b2b2b70]"
          >
            <ChevronLeft
            style={{
              color: primaryColor
            }}
             />
          </button>
        </div>
      </div>

      {/* mobile nav */}
      <div className=" fixed bottom-0 right-0 left-0 lg:hidden bg-[#131212] z-[9999999999999] lg:z-0 h-[50px] lg:h-full w-full lg:w-[50px] flex flex-col justify-end lg:pb-10">
        <div className=" flex flex-row-reverse items-end lg:justify-end lg:flex-col gap-0.5 lg:mt-auto ">
          <button
            onClick={() => {
              const selectedIndex = projectList.findIndex(
                (item) => item.id === selected?.id
              );
              // if (selectedIndex < projectList.length - 1) {
              //   setSelected(projectList[selectedIndex + 1]);
              // }
              if (projectList.length > 0) {
                setSelected(
                  projectList[(selectedIndex + 1) % projectList.length]
                );
              }
            }}
            className="h-[50px] lg:h-[48px] w-[55px] lg:w-full flex items-center justify-center bg-[#2b2b2b30] hover:bg-[#2b2b2b70]"
          >
            <ChevronRight style={{
              color: primaryColor
            }} />
          </button>
          <button
            onClick={() => {
              const selectedIndex = projectList.findIndex(
                (item) => item.id === selected?.id
              );
              if (projectList.length > 0) {
                // Go to previous, or loop to last if at the start
                const prevIndex =
                  (selectedIndex - 1 + projectList.length) % projectList.length;
                setSelected(projectList[prevIndex]);
              }
            }}
            className="h-[50px] lg:h-[48px] w-[55px] lg:w-full flex items-center justify-center bg-[#2b2b2b30] hover:bg-[#2b2b2b70]"
          >
            <ChevronLeft
            style={{
              color: primaryColor
            }}
             />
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
