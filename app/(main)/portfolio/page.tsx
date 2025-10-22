"use client";

import { Link2Icon } from "lucide-react";
import React, { useState } from "react";
import { projects as initialProjects } from "@/resources/data";
import EmblaCarousel from "./_components/embla-carousel";
import { EmblaOptionsType } from "embla-carousel";
import UiLine from "@/components/ui-line";

// import styles from "./style.module.css";
// import Autoplay from "embla-carousel-autoplay";

type Project = (typeof initialProjects)[number];

const OPTIONS: EmblaOptionsType = { loop: true };
const SLIDES = initialProjects.map((p) => p.img);
// const dropList = ["projects", "web app", "mobile app", "website", "wordpress"];

function Projects() {
  const projectList = initialProjects;
  const [selected, setSelected] = useState<Project>(projectList[0]);
  // const [emblaRef, emblaApi] = useEmblaCarousel(
  //   { loop: false }
  //   //  [Autoplay()]
  // );

  // const [dropdownSelected, setDropdownSelected] = useState("web app");
  // const [showList, setShowList] = useState<Project[] | []>([]);

  // useEffect(() => {
  //   const filtered = projectList.filter(
  //     (item) => item.type === dropdownSelected
  //   );
  //   setShowList(filtered);
  // }, [dropdownSelected, projectList]);

  return (
    <div
      className={` w-full h-full bg-p-dark-600 flex flex-col md:flex-row px-0 md:px-24 cbase-text `}
    >
      <div className="flex flex-col-reverse gap-5 justify-between md:flex-row w-full h-full overflow-y-auto">
        <div className="w-full h-[45%] md:h-full md:w-1/2 pt-2 pb-16 md:pt-16 md:pb-16 flex flex-col px-5 md:px-0 md:pr-14">
          <div className=" w-full h-full flex flex-col justify-between">
            <div>
              <h6 className=" w-fit text-[12px] text-primary uppercase font-oswald ">
                {selected?.type}
              </h6>
              <div className=" inline-flex items-center sm:w-[80%] mb-4 md:mb-5 ">
                <h3
                  className={`font-oswald leading-8 md:leading-12 text-[24px] capitalize lg:text-[40px] tracking-wide h-fit`}
                >
                  {selected?.title}
                </h3>

                <a
                  href={selected?.link}
                  target="_blank"
                  rel="noreferrer"
                  className=" ml-2 mt-1"
                >
                  {" "}
                  <Link2Icon className=" text-primary h-6 w-8" />
                </a>
              </div>

              <p className=" mt-1 opacity-90">
                {selected?.desc}
                {/* {selected?.desc?.length > 30
                        ? selected?.desc?.slice(0, 30) + "..."
                        : selected?.desc} */}
              </p>
              {/* demo btn */}
              {/* <div className=" mt-3 md:mt-5 h-[35px] flex gap-4 items-center px-2 opacity-80">
                <div
                      onClick={() => setIsOpen(true)}
                      className=" animate-pulse"
                    >
                      {" "}
                      <ChevronDownCircle className="  text-[#997e24]" />
                    </div>

              </div> */}
            </div>

            <div className="pb-10 sm:pb-16">
              <div className="md:w-1/2 cbase-text !text-[15px] min-h-[50px]">
                <UiLine />
                {selected?.stack}
              </div>
            </div>
          </div>
        </div>

        {/* carousel */}
        <div className="w-full h-[40%] pt-4 md:pt-0 md:h-full md:w-1/2">
          <EmblaCarousel
            slides={SLIDES}
            options={OPTIONS}
            setContent={(v) => setSelected(projectList[v])}
          />
        </div>
      </div>

      {/* ========= side-list */}
      {/* <div className="w-[250px] h-full flex flex-col">
        <div className="h-8 w-full mb-8 ">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className=" !text-sm rounded capitalize !border-[#242425]/50"
              >
                {dropdownSelected ? dropdownSelected : "Projects"}{" "}
                <ChevronDown />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-56 ml-[110px] mt-1 h-fit py-4 px-3 bg-[#242424] text-[#f5f5f5] border-[1px] border-stone-500 rounded z-[999999]">
              {dropList?.map((item, i) => {
                return (
                  <div
                    key={i}
                    onClick={() => {
                      setDropdownSelected(item);
                    }}
                    className="h-[48px] "
                  >
                    <DropdownMenuItem className="pb-2 capitalize hover:text-white/60 cursor-pointer transition-all duration-400">
                      {item}
                    </DropdownMenuItem>
                    {dropList?.length - 1 !== i && (
                      <Separator className=" bg-white/20 mb-2" />
                    )}
                  </div>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className=" flex-1">
          <div className=" border-l border-white/30 flex flex-col gap-2 h-full w-full overflow-y-auto py-1 ">
            {showList?.map((item, i) => (
              <button
                key={i}
                onClick={() => setSelected(item)}
                style={{
                  color: selected?.id === item?.id ? "#fff" : "#ffffff70",
                }}
                className={` w-full h-[48px] ml-[-6px] z-[9999] flex items-center gap-3 px-1 text-left cbase-text cursor-pointer transition-all duration-300 ease-in-out`}
              >
                <div
                  className="h-full w-2 rounded-md"
                  style={{
                    backgroundColor:
                      selected?.id === item?.id ? primaryColor : "",
                  }}
                ></div>
                {item?.title}
              </button>
            ))}
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default Projects;
