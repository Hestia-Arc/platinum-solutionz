import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import React, { useState } from "react";

function Projects() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className=" h-screen p-4 lg:pt-16 lg:pb-1 lg:px-10">
      {/* large screens */}
      <div className=" h-[100%] w-full hidden lg:flex items-start gap-14">
        <div className="w-[220px]">
          <div>
            <h5 className=" leading-7 text-title mb-5">Projects</h5>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolo.
            </p>
          </div>

          {/* btns */}
          <div className="flex flex-col gap-1 mt-14.5">
            <div
              style={{
                backgroundColor: "rgba(130, 36, 227, 0.04)",
                borderBottom: "1px solid rgba(255,255,255, .04)",
                boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
              }}
              className={style}
            >
              Enterprise
            </div>
            <Separator />
            <div className={style}>Wordpress</div>
            <Separator />
            <div className={style}>Landing Pages</div>
          </div>

          {/* prev/next */}
          <div></div>
        </div>

        {/* right */}
        <div className="flex-1 h-full  ">
          {!isOpen && (
            <div className="flex-1 h-full flex flex-wrap justify-between ">
              {[
                "Cr-cycle Real Estate CRM",
                "Le_Cadance E-commerce",
                "Mutual Video Application",
                "Subscription Application",
              ]?.map((item, i) => {
                return (
                  <div
                    key={i}
                    className=" w-[48%] h-[45%] rounded flex flex-col gap-2 "
                  >
                    <div
                      key={i}
                      className=" w-full h-[80%] rounded "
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
                    ></div>
                    <div
                      onClick={() => setIsOpen(true)}
                      style={{
                        backgroundColor: "rgba(96, 71, 10, 0.05)",
                        borderBottom: "1px solid rgba(255,255,255, .04)",
                        boxShadow: "0 0 10px rgba(9, 15, 21, .7)",
                      }}
                      className="h-10 flex items-center px-2"
                    >
                      {item}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* item details */}
          {isOpen && (
            <div className="w-full h-full border">
              <div>breadcrumb</div>
            </div>
          )}
        </div>
      </div>

      {/* mobile */}
      <div className=" h-[100%] w-full flex flex-col items-start gap-3">
        <h5 className=" leading-7 text-title ">Projects</h5>

        {/* btns */}
        <div className="flex  gap-1 ">
          <div
            style={{
              backgroundColor: "rgba(130, 36, 227, 0.04)",
              borderBottom: "1px solid rgba(255,255,255, .04)",
              boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
            }}
            className={style}
          >
            Enterprise
          </div>
          {/* <Separator orientation="horizontal" /> */}
          <div className={style}>Wordpress</div>
          {/* <Separator orientation="horizontal" /> */}
          <div className={style}>Landing Pages</div>
        </div>

        {/* prev/next */}
        <div></div>

        {/* right */}
        <div className="flex-1 h-full  ">
         {/* <ScrollArea  className="h-[300px]"> */}
            <div className="flex-1 h-full flex flex-wrap justify-between ">
              {[
                "Cr-cycle Real Estate CRM",
                "Le_Cadance E-commerce",
                "Mutual Video Application",
                "Subscription Application",
              ]?.map((item, i) => {
                return (
                  <div
                    key={i}
                    className=" w-[48%] h-[45%] rounded flex flex-col gap-2 "
                  >
                    <div
                      key={i}
                      className=" w-full h-[80%] rounded "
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
                    ></div>
                    <div
                      onClick={() => setIsOpen(true)}
                      style={{
                        backgroundColor: "rgba(96, 71, 10, 0.05)",
                        borderBottom: "1px solid rgba(255,255,255, .04)",
                        boxShadow: "0 0 10px rgba(9, 15, 21, .7)",
                      }}
                      className="h-10 flex items-center px-2"
                    >
                      {item}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* <ScrollBar orientation="vertical"/> */}
            {/* </ScrollArea> */}

          {/* item details */}
          {/* {isOpen && (
            <div className="w-full h-full border">
              <div>breadcrumb</div>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
}

export default Projects;

export const style = "h-8 lg:h-10 flex items-center px-3  ";
