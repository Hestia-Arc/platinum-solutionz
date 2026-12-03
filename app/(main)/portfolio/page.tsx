"use client";

import { useState } from "react";
import { projects as initialProjects } from "@/resources/data";
import UiLine from "@/components/ui-line";
import { Link2Icon } from "lucide-react";
import { dmMono } from "@/resources/fonts";

type Project = (typeof initialProjects)[number];

function Portfolio() {
  const projectList = initialProjects;
  const [selected, setSelected] = useState<Project>(projectList[0]);

  return (
    <div
      className={`${dmMono.className} w-full h-full flex flex-col-reverse md:flex-row md:pl-24 bg-p-dark-600`}
    >
      <div className="h-[50%] w-full md:w-1/2 md:pr-20">
        <div className="mx-5 my-14 pb-20 md:pb-0 md:mx-0 ">
          <div>
            <div className={`  w-full h-full flex flex-col gap-10`}>
              <div>
                <h6 className={` w-fit text-[11.5px] text-primary uppercase  `}>
                  {selected?.type}
                </h6>
                <div className=" inline-flex items-center sm:w-[100%] mb-4 md:mb-5 ">
                  <h3
                    className={`font-oswald font-bold text-p-white-200 leading-8 md:leading-12 text-[28px] capitalize lg:text-[38px] tracking-wide h-fit`}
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

                <p className=" text-p-white-200 mt-1 opacity-90">
                  {selected?.desc}
                  {/* {selected?.desc?.length > 30
                        ? selected?.desc?.slice(0, 30) + "..."
                        : selected?.desc} */}
                </p>
              </div>

              <div className="">
                <div className="w-[80%] text-p-dark-500 cbase-text !text-[15px] min-h-[50px]">
                  <UiLine />
                  {selected?.stack}
                </div>
              </div>
            </div>

            <div className="mt-10 relative h-[300px]">
              <div
                style={{
                  backgroundImage: `url(${selected.img})`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                  backgroundPosition: "top right",
                }}
                className="w-full h-[300px] rounded-xs "
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* bg */}
      <div
        style={{
          backgroundImage: `url(/mountain-bg.jpg)`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "top right",
        }}
        className="w-full h-[500px] sm:h-full md:w-1/2 text-p-white-100 inset-0 pl-10 md:pl-20 py-10 md:py-14 flex justify-end "
      >
        <div>
          <div className=" pr-[45px] sm:pr-[50px] ">
            <h3
              className={`font-oswald text-right font-light tracking-tighter capitalize text-[32px] md:text-[44px]`}
            >
              Portfolio
            </h3>
            {/* <h3 className=" text-right font-oswald font-bold tracking-tighter capitalize text-[28px] md:text-[44px] mt-[-14px] mb-3 md:mb-5">
              Experience
            </h3> */}
          </div>

          <div className=" bg-primary/88 pr-[45px] sm:pr-[50px] h-[200px] overflow-y-scroll sm:h-fit min-w-[200px] py-10 md:py-14 rounded-[2px]">
            <div className="">
              {projectList?.map((item, i) => {
                return (
                  <button
                    key={i}
                    className={`h-[52px] w-full flex items-center px-6 sm:px-8 border-b-[1px] border-p-dark-400/40 transition-all duration-500 ${
                      item?.title === selected?.title
                        ? "bg-p-white-200 text-primary"
                        : ""
                    } `}
                    onClick={() => setSelected(item)}
                  >
                    {item?.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
