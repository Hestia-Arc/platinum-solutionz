'use client'

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { didact, oswald, primaryColor } from "@/resources/utils";
import { ArrowRight, ChevronDown } from "lucide-react";
// import { Award, User } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

function About() {
  const [card, setCard] = useState(1);
  const [xCard, setXCard] = useState<(typeof expList)[0] | undefined>(
    expList?.[0]
  );

  return (
    <div
      className={` ${didact.className} font-[family-name:var(--font-didact)] flex-1 relative z-[999] flex justify-center p-3 lg:p-0 lg:pt-14 lg:pb-2 lg:pr-5 overflow-y-hidden `}
    >
      {/* inner */}
      <div className="w-full h-full relative flex flex-col lg:flex-row lg:justify-end lg:gap-28 ">
        {/* content */}
        <div className="h-[88%]  lg:h-full lg:flex-1 flex flex-col lg:ml-10 pt-3  ">
          {/* cards top */}
          {card === 1 && (
            <div className=" w-full h-full flex-1 flex flex-col lg:flex-row  justify-center font-light pt-2 lg:py-7">
              {/* card agile left */}
              <div
                style={{ borderColor: primaryColor + 90 }}
                className={`hidden lg:flex flex-col justify-center h-full w-[250px] mr-20 border  rounded-xs relative `}
              >
                <div className="flex flex-col gap-3 opacity-95 absolute slide-out-to-top-1/2 -right-8 bg-[#202020] p-3 rounded-md">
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
                        className={`h-[45px] w-[180px] rounded-xs flex items-center justify-center  p-1 px-2 uppercase text-[11px] `}
                      >
                        {item.tag}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* mobile agile */}
              <div
                style={{ borderColor: primaryColor }}
                className="flex lg:hidden  justify-center h-[70px] w-full mb-20 border rounded-xs relative "
              >
                <div className="flex justify-center flex-wrap gap-3 opacity-95 absolute top-1/3 right-0 mx-3 bg-[#202020] p-3 rounded-md">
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
                        className={`h-[35px] w-[80px] rounded-xs flex items-center justify-center  p-1 px-2 uppercase text-[11px] `}
                      >
                        {item.tag}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/*  */}
              <div className=" flex-1 lg:h-full flex flex-col items-center gap-4 lg:gap-10 text-[20px]  font-light bg-[#24242495] p-4 lg:p-6 rounded overflow-y-scroll">
                <p className="text-[16px] lg:text-[18px]">
                  As a driven and detail-oriented software developer, I&apos;m
                  adept in building modern, responsive UI and functional web
                  solutions that deliver on your specific needs. I leverage my
                  experience in building intuitive web interfaces that drive
                  results.
                </p>

                <div className=" w-full">
                  <h3
                    className={`${oswald.className} font-[family-name:var(--font-oswald)] text-[22px] text-[#997e24]`}
                    // style={{ borderColor: primaryColor }}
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
                </div>
              </div>
            </div>
          )}

          {/* skills */}
          {card === 2 && (
            <div className=" w-full flex-1 flex flex-col lg:flex-row items-center gap-2 lg:gap-5 font-light pt-2 lg:py-7">
              <div
                style={{ backgroundColor: primaryColor + 98 }}
                className="flex-1 rounded-xs h-full w-full lg:w-[150px]"
              ></div>
              <div className="flex-1 bg-[#24242495] rounded-xs h-full w-full lg:w-[150px]"></div>
              <div className="flex-1 bg-[#24242495] rounded-xs h-full w-full lg:w-[150px]"></div>
            </div>
          )}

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
                <div
                  className={`${oswald.className} font-[family-name:var(--font-oswald)] hidden lg:block`}
                >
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

          {/* services */}
          {/* {card === 1 && ( )} */}
        </div>

        {/* card3 */}
        <div
          style={{ borderColor: primaryColor + 99 }}
          className=" border-t-[1px] pt-1 h-full hidden lg:flex flex-col items-end w-[300px] ml-16"
        >
          <div
            style={{
              backgroundColor: "rgba(30, 115, 190, .05)",
              // boxShadow: "0 10px 40px rgba(9, 15, 21, 0.60)",
            }}
            className=" hidden  h-fit w-[300px] relative border-x-[1px] border-[#30312c] lg:flex flex-col items-center shadow-2xl py-8"

            // className=" h-full w-[300px] bg-[#111111] border border-[#1d1c1c] flex flex-col items-center shadow-2xl py-8 rounded-sm "
          >
            <div className=" absolute top-10 -left-20 flex flex-col justify-center items-end bg-[#202020] h-[80px] w-[130px] px-3 rounded">
              <h6 className=" text-[16px] opacity-65">
                {card === 1 ? "A little" : "My"}
              </h6>
              <h4
                className={`${oswald.className} font-[family-name:var(--font-oswald)] text-[22px] text-[#997e24]`}
              >
                {card === 1 && "ABOUT ME"}
                {card === 2 && "SKILLS"}
                {card === 3 && "EXPERIENCES"}
                {card === 4 && "SERVICES"}
                {card === 5 && "CONTACT"}
              </h4>
            </div>

            {/* top */}
            <div className=" flex flex-col items-center">
              <div className=" rounded-full  h-[150px] w-[150px] relative antialiased">
                <Image
                  src={"/dev_picture.jpg"}
                  alt="Dev's Picture"
                  fill
                  style={{ objectFit: "cover" }}
                  className="bg-cyan-900 rounded-full"
                />
              </div>

              <div className=" text-center">
                <h3
                  className={` ${didact.className} font-[family-name:var(--font-didact)] uppercase text-[26px]`}
                >
                  {" "}
                  Afolabi Esther
                </h3>
                <div
                  className={`${didact.className} font-[family-name:var(--font-didact)]`}
                >
                  Creative Software Developer
                </div>
              </div>
            </div>
          </div>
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
          </Link>{" "}
          {/*  */}
          <div className=" hidden w-[300px] lg:flex flex-col items-end gap-1 pr-2 text-[18px] mt-10">
            <Button
              variant="ghost"
              onClick={() => setCard(1)}
              className={`${
                card === 1
                  ? `text-[${primaryColor}] hover:text-[#f5f5f5]`
                  : "text-[#f5f5f5] hover:text-[#f5f5f5]"
              } `}
            >
              Intro
              {card === 1 && <ArrowRight />}
            </Button>
            {/* <Button
              variant="ghost"
              onClick={() => setCard(2)}
              className={`${
                card === 2
                  ? `text-[${primaryColor}] hover:text-[#f5f5f5]`
                  : "text-[#f5f5f5] hover:text-[#f5f5f5]"
              } `}
            >
              Skills
            </Button> */}
            <Button
              variant="ghost"
              onClick={() => setCard(3)}
              className={`${
                card === 3
                  ? `text-[${primaryColor}] hover:text-[#f5f5f5]`
                  : "text-[#f5f5f5] hover:text-[#f5f5f5]"
              } `}
            >
              Experiences
              {card === 3 && <ArrowRight />}
            </Button>
          </div>
        </div>

        {/* mobile card3 */}
        <div
          style={{ borderColor: primaryColor + 99 }}
          className=" fixed bottom-0 right-0 left-0 border-t-[1px] pt-1 h-[55px] mx-3 lg:hidden flex justify-end"
        >
          <Button
            variant="ghost"
            onClick={() => setCard(1)}
            style={{ color: card === 1 ? primaryColor : "" }}
          >
            Intro
          </Button>
          {/* <Button
            variant="ghost"
            onClick={() => setCard(2)}
            style={{ color: card === 2 ? primaryColor : "" }}
          >
            Skills
          </Button> */}
          <Button
            variant="ghost"
            onClick={() => setCard(3)}
            style={{ color: card === 3 ? primaryColor : "" }}
          >
            Experiences
          </Button>
        </div>
      </div>
    </div>
  );
}

export default About;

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
