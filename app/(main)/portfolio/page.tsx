"use client";

import { Link } from "lucide-react";
import React, { useState } from "react";
import { projects as initialProjects } from "@/resources/data";
import { Separator } from "@/components/ui/separator";
import { primaryColor } from "@/resources/utils";
import EmblaCarousel from "./_components/embla-carousel";
import { EmblaOptionsType } from "embla-carousel";
// import { Button } from "@/components/ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuTrigger,
//   DropdownMenuContent,
//   DropdownMenuItem,
// } from "@radix-ui/react-dropdown-menu";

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
      className={` w-full h-full flex flex-col md:flex-row md:pr-12 md:pl-10 cbase-text `}
    >
      {/* left */}
      <div className="flex flex-col-reverse justify-between md:flex-row gap-8 w-full h-full">
        {/* carousel */}
        <div className="w-full h-[280px] md:h-full md:w-[55%]">
          <EmblaCarousel
            slides={SLIDES}
            options={OPTIONS}
            setContent={(v) => setSelected(projectList[v])}
          />
        </div>

        <div className="w-full md:w-[38%] md:pr-6 flex flex-col md:justify-end">
          <div className=" w-full">
            <div>
              <h6 className=" w-fit px-2 py-1 text-[12px] text-[#997e24] uppercase font-oswald bg-[#242425] rounded">
                {selected?.type}
              </h6>
              <h3
                className={`font-marcellus leading-8 md:leading-12 text-[28px] uppercase lg:text-[46px] tracking-wide h-fit mt-1 md:mt-3 `}
              >
                {selected?.title}
              </h3>
            </div>

            <p className=" mt-1 md:mt-3 opacity-90">
              {selected?.desc}
              {/* {selected?.desc?.length > 30
                        ? selected?.desc?.slice(0, 30) + "..."
                        : selected?.desc} */}
            </p>
            {/* demo btn */}
            <div className=" mt-3 md:mt-5 h-[35px] flex gap-4 items-center px-2 opacity-80">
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
            </div>
            <Separator className=" bg-white/20 mt-4 mb-2" />
            <div className="bg-[#242424]/50 w-full min-h-[50px] opacity-90 p-3 rounded-sm">
              {selected?.stack}
            </div>
          </div>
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
