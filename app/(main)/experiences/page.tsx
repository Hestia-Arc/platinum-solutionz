"use client";

import { dmMono } from "@/resources/fonts";
import { useState } from "react";

function Experiences() {
  const [xCard, setXCard] = useState<(typeof expList)[0] | undefined>(
    expList?.[0]
  );

  return (
    <div
      className={` ${dmMono.className} w-full h-full flex flex-col-reverse md:flex-row md:pl-24 bg-p-dark-600`}
    >
      <div className="w-full h-[50%]  md:w-1/2 md:pr-20">
        <div className="mx-5 my-14 pb-20 md:pb-0 md:mx-0 ">
          <div>
            <div className="flex items-center gap-3 ">
              <h6 className=" w-fit text-[12px] text-primary capitalize  ">
                {xCard?.role}
              </h6>
              <p className="text-[14px] font-oswald text-p-dark-500">
                | {xCard?.date}
              </p>
            </div>

            <h3 className=" font-oswald text-p-white-200 font-bold tracking-tighter capitalize text-[28px] md:text-[44px] mb-5">
              {xCard?.name}
            </h3>
          </div>

          <div className="pl-1 h-[400px] overflow-y-auto">
            <ul className="cbase-text flex flex-col gap-3">
              {xCard?.info.map((item, i) => (
                <li key={i} className="flex gap-2">
                  {" "}
                  - <p>{item}</p>{" "}
                </li>
              ))}
            </ul>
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
          <div className="pr-[45px] sm:pr-[50px] ">
            {/* <h3 className=" text-right font-oswald font-light tracking-tighter capitalize text-[28px] md:text-[44px]">
              Work
            </h3> */}
            <h3 className=" text-right font-oswald font-light tracking-tighter capitalize text-[32px] md:text-[44px]  mb-1 md:mb-1">
              Experience
            </h3>
            {/* <p className="cbase-text">
              Collaborated with the Frontend Lead to create reusable components
              using React & Typescript, cutting development time by 15%
            </p> */}
          </div>

          <div className=" bg-primary/88 pr-[45px] sm:pr-[50px] h-fit min-w-[200px] py-10 md:py-14 rounded-[2px]">
            <div className="">
              {expList?.map((item, i) => {
                return (
                  <button
                    key={i}
                    className={`h-[52px] w-full flex items-center px-6 sm:px-8 border-b-[1px] border-p-dark-400/40 transition-all duration-500 ${
                      item?.name === xCard?.name
                        ? "bg-p-white-200 text-primary"
                        : ""
                    } `}
                    onClick={() => setXCard(item)}
                  >
                    {item?.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ======================================= */}
      {/* <div className="flex-1"></div>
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
      </div>{" "} */}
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
      {/* {card === 3 && ( */}
      {/* <div className=" w-full h-full flex-1 flex flex-col lg:flex-row  justify-center gap-1 lg:gap-5 pt-5 lg:py-7 font-light ">
        <div className="hidden w-[200px] lg:flex flex-col gap-4 pr-8 border-r-[1px] border-stone-600 h-full text-[18px]">
         
        </div>

    

        
      </div> */}
    </div>
  );
}

export default Experiences;

const expList = [
  {
    name: "Learn2Earn AI Engineering Training",
    date: "Feb 2026 - Present",
    role: "AI Engineering Training",
    info: [
      "Practical training and project-based learning covering full-stack software development, backend engineering, Python application development, and AI-powered applications.",
    ],
  },
  {
    name: "Netware Innovative Labs",
    date: "April 2024 - June 2025",
    role: "Frontend Developer",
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
    role: "Frontend Developer",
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
    role: "Backend Developer",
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
