"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { primaryColor } from "@/resources/utils";
import { ArrowRight, ChevronDown } from "lucide-react";
// import { Award, User } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";

function Experiences() {
  const [card, setCard] = useState(1);
  const [xCard, setXCard] = useState<(typeof expList)[0] | undefined>(
    expList?.[0]
  );

  return (
    <div
      className={` w-full h-full relative z-[999] flex flex-col gap-4 md:px-16 overflow-y-hidden `}
    >
      <div className="flex-1"></div>
      <Separator />
      <div className="w-full h-[100px] flex gap-3">
        {[
          { tag: "plan", color: "#B12930" },
          { tag: "Analysis", color: "#283E6B" },
          { tag: "design", color: "#0094DB" },
          { tag: "implement", color: "#0B9E8A" },
          { tag: "testing", color: "#EBB717" },
          { tag: "maintenance", color: "#EF8201" },
        ].map((item, i) => {
          return (
            <div
              key={i}
              style={{
                // border: `2px solid ${item?.color}`,
                backgroundColor: item?.color,
              }}
              className={`h-full w-2/3 rounded-lg bg-[#24252470] flex items-center justify-center  p-1 px-2 uppercase text-[11px] `}
            >
              {item.tag}
            </div>
          );
        })}
      </div>{" "}
      {/* <p className="text-[16px] lg:text-[18px]">
                 
                </p> */}
      {/* <div className=" w-full">
                  <h3
                    className={`text-[22px] text-[#997e24]`}
                    style={{ borderColor: primaryColor }}
                  >
                    My stack:
                  </h3>

                  <div className="lg:bg-[#55555550] rounded-sm p-0 lg:p-4 mt-2 text-[14px] grid grid-cols-4 gap-x-2">
                    <ul className="flex flex-col gap-1 border-r-[1px] border-stone-600 ">
                      <li>HTML5</li>
                      <li>CSS</li>
                      <li>Javascript</li>
                      <li>Typescript</li>
                    </ul>
                    <ul className="flex flex-col gap-1 border-r-[1px] border-stone-600 ">
                      <li>SASS</li>
                      <li>Bootstrap</li>
                      <li>Tailwind CSS</li>
                      <li>Material UI</li>
                      <li>Chakra UI</li>
                      <li>Shadcn UI</li>
                    </ul>
                    <ul className="flex flex-col gap-1 border-r-[1px] border-stone-600 ">
                      <li>React</li>
                      <li>Nextjs</li>
                      <li>Vuejs</li>
                      <li>Nodejs</li>
                      <li>MongoDB</li>
                      <li>Expressjs</li>
                    </ul>
                    <ul>
                      <li>Supabase</li>
                      <li>Firebase</li>
                      <li>Git/GitHub</li>
                      <li>Jest</li>
                      <li>Socket.io</li>
                    </ul>
                  </div>
                </div> */}
      {/* experiences */}
      {card === 3 && (
        <div className=" w-full h-full flex-1 flex flex-col lg:flex-row  justify-center gap-1 lg:gap-5 pt-5 lg:py-7 font-light ">
          <div className="hidden w-[200px] lg:flex flex-col gap-4 pr-8 border-r-[1px] border-stone-600 h-full text-[18px]">
            {expList?.map((item, i) => {
              return (
                <div
                  key={i}
                  style={{
                    color: item?.name === xCard?.name ? primaryColor : "",
                  }}
                  onClick={() => setXCard(item)}
                >
                  {item?.name}
                </div>
              );
            })}
          </div>

          {/* mobile list dropdown */}
          <div className="h-fit flex lg:hidden gap-4 mb-4">
            <div className="h-8 w-8 ">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className=" rounded border-stone-500"
                  >
                    <ChevronDown />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-56 ml-3 p-3 bg-[#242424] text-[#f5f5f5] border-[1px] border-stone-500 rounded z-[999999]">
                  {expList?.map((item, i) => {
                    return (
                      <div
                        key={i}
                        onClick={() => {
                          setXCard(item);
                        }}
                      >
                        <DropdownMenuItem>{item.name}</DropdownMenuItem>
                        {expList?.length - 1 !== i && (
                          <DropdownMenuSeparator className="border-[1px] border-stone-900" />
                        )}
                      </div>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div>
              <h3
                style={{ color: primaryColor }}
                className="text-[18px] lg:text-[40px] text-[#997e24] font-semibold  "
              >
                {xCard?.name}
              </h3>
              <p className="text-[16px] text-stone-400">{xCard?.date}</p>
            </div>
          </div>

          {/*  */}
          <div className=" flex-1 flex flex-col  gap-8 bg-[#24242495] p-4 rounded text-[20px] font-light overflow-y-scroll">
            <div className={`hidden lg:block`}>
              <h3
                style={{ color: primaryColor }}
                className="text-[20px] lg:text-[40px] font-semibold  "
              >
                {xCard?.name}
              </h3>
              <p className="text-[16px] text-stone-400">{xCard?.date}</p>
            </div>
            <ul className="text-[16px] text-stone-400 flex flex-col gap-3">
              {xCard?.info.map((item, i) => (
                <li key={i} className="flex gap-2">
                  {" "}
                  - <p>{item}</p>{" "}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {/* <div className=" rounded-full  h-[150px] w-[150px] relative antialiased">
                <Image
                  src={"/dev_picture.jpg"}
                  alt="Dev's Picture"
                  fill
                  style={{ objectFit: "cover" }}
                  className="bg-cyan-900 rounded-full"
                />
              </div> */}
      {/* <div className=" text-center">
                <h3 className={` uppercase text-[26px]`}> Afolabi Esther</h3>
                <div className={``}>Creative Software Developer</div>
              </div> */}
      {/*            
          <Link
            href="/Afolabi_Esther_Resume.pdf"
            download="Esther's Cv"
            style={{ width: "100%" }}
          >
            <button
              className="h-[42px] w-full mt-1 rounded uppercase hover:bg-[#6B874850] hover:text-gray-300"
              style={{ backgroundColor: primaryColor }}
            >
              download Resume
            </button>
          </Link>{" "} */}
    </div>
  );
}

export default Experiences;

const expList = [
  {
    name: "Netware Innovative Labs",
    date: "April 2024 - Present",
    info: [
      "Contributed to translating high-fidelity Figma designs into functional and accessible user interfaces by collaborating with the Frontend Lead  UI designer using React, TailwindCSS and MUI, ensuring a consistent and enjoyable user interface across the application.",
      "Collaborated with the Frontend Lead to create reusable components using React & Typescript, cutting development time by 15%",
      "Implemented Redux Toolkit to streamline global state management in the Reydesk help desk application, improving data handling efficiency.",
      "Integrated external APIs to enable key features and enhance user functionality.",
      "Participated in weekly team demos to share updates, address challenges, and receive feedbacks, driving continuous improvement and ensuring timely task completion.",
      "Collaborated effectively with the Frontend Lead using Git and GitHub for version control to enhance teamwork and streamline development workflows.",
    ],
  },
  {
    name: "Huygensoft Limited",
    date: "October 2022 - February 2024",
    info: [
      "Successfully translated high-fidelity Figma designs into functional and accessible user interfaces, improving user satisfaction and engagement.",
      "Developed landing pages for a SPA store, and other businesses using HTML,CSS, Bootstrap,SASS and JS.",
      "Built reusable and accessible user interface components with React, Material UI (MUI) & styled components for maintainability and scalability.",
      "Integrated Redux Toolkit/Context API for efficient global management of data across the code, ensuring proper separation of concerns within the application. ",
      "Interact with backend APIs from the front end using React-query (Tanstack). ",
      "Leveraged Git and GitHub for version control to enhance teamwork and streamline development workflows. (add firebase too)",
      "Engage in weekly demo sessions to iron out issues and present tasks assigned.",
    ],
  },
  {
    name: "Splitify",
    date: "June 2024",
    info: [
      "This is a group project from Shecode Africa X FedEx academy cohort 1. I led backend development for Splitify, a MERN stack expense splitting application.",
      "Designed and implemented RESTful APIs to facilitate seamless communication between frontend and backend, enabling all core CRUD (Create, Read, Update, Delete) operations for expense and user management.",
      "Architected backend services adhering to the MVC (Model-View-Controller) pattern, which enhanced modularity, maintainability, and scalability of the application.",
      ,
      "Secured user data and access by developing a JWT-based authentication and authorization system, including password hashing and salting for robust security.",
      ,
      "Implemented robust server-side data validation across all API routes to maintain data integrity and enhance security.",
      "Collaborated closely with the frontend developer to integrate APIs, manage state, troubleshoot issues, and guarantee a cohesive and secure application experience.",
    ],
  },
];
