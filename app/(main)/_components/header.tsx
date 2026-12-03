"use client";

import {
  LayoutDashboard,
  GalleryVerticalEnd,
  ChartGantt,
  // HandPlatter,
  // LibraryBig,
  Menu,
  User,
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { dmMono } from "@/resources/fonts";

function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(items[0]);

  return (
    <div>
      <AnimatePresence>
        {/* m-nav dropdown */}
        {menuOpen && (
          <motion.div
            key="side-menu"
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="h-fit w-[250px] rounded-tr-xs border border-p-dark-500/20  bg-p-dark-600 pl-10 pt-10 pb-5 transition-all duration-300"
          >
            <div className=" h-full w-full flex flex-col">
              {items.map((item, i) => {
                return (
                  <Link
                    key={item.title}
                    href={item.url}
                    onClick={() => {
                      setSelected(item);
                      setMenuOpen(false);
                    }}
                    className={` h-[50px] ${
                      items?.length - 1 !== i && "border-b-[1px] "
                    } border-p-dark-500/50 capitalize px-4 flex items-center gap-1 font-oswald text-white text-[16px] ${
                      pathname === item.url ? "bg-cyan-700" : ""
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span className=" mt-[2px]">{item.title}</span>
                  </Link>
                );
              })}

              {/* <div>&copy; {date} Platinum_Hestia</div> */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`z-[999] w-full h-[65px] overflow-x-hidden text-[15px] px-1 md:px-24 border-t-[1px] border-p-dark-500/20 flex bg-p-dark-600 `}
      >
        <div className="h-full w-full flex justify-between ">
          {/* l-screen nav */}
          <div
            style={{
              color: "rgba(255,255,255,.8)",
            }}
            className="hidden md:flex gap-3"
          >
            {items.map((item) => {
              return (
                <Link
                  key={item.title}
                  href={item.url}
                  className={` h-[52px] px-4 pt-4 pb-1 flex items-center gap-1 uppercase ${
                    dmMono.className
                  } text-[14px] ${
                    pathname === item.url
                      ? "text-white bg-cyan-700 rounded-b-xs"
                      : "text-p-white-100"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span className=" mt-[2px]">{item.title}</span>
                </Link>
              );
            })}
          </div>

          {/* m-nav */}
          <div className="flex items-center gap-1 md:hidden ">
            <button className="" onClick={() => setMenuOpen(!menuOpen)}>
              <Menu className=" w-10 text-[#fefffe]" />
            </button>

            <div
              className={` h-full px-4 flex items-center uppercase ${dmMono.className} text-[15px] text-white bg-cyan-700 rounded-b-xs `}
            >
              {/* <item.icon className="h-4 w-4" /> */}
              <span className=" mt-[2px]">{selected.title}</span>
            </div>
          </div>

          <div className="h-[52px] pt-4 pl-1 pr-1 md:pr-0 flex items-center gap-1 text-primary ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 28 28"
              strokeWidth="1.5"
              stroke="currentColor"
              className="size-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z"
              />
            </svg>

            <div className={`flex flex-col ${dmMono.className} `}>
              <div className="text-[11px]">Got a project?</div>
              <a
                href="mailto:starafolab@gmail.com"
                className="text-p-white-100 text-[14px] "
              >
                starafolab@gmail.com
              </a>
            </div>
          </div>

          {/* <Image
                    src={"/dev_picture.jpg"}
                    alt="Dev's Picture"
                    fill
                    style={{ objectFit: "cover" }}
                    className="bg-cyan-900 rounded-full"
                  /> 
                </div>
                <div className="h-[70px] w-[65%] p-2 text-[18px] flex flex-col justify-center items-end  border-t-[1px] border-b-[1px] border-stone-700 ">
                  <h4 className={` uppercase text-[14px] text-[#f5f5f5]`}>
                    Afolabi Esther
                  </h4>
                  <p className="text-[12px] text-right text-stone-500">
                    {" "}
                    Front-end Developer
                  </p>
                </div>
              </div>

              <SheetDescription>
                <div className="text-[10px] ">
                  @{new Date().getFullYear()}. Platinum_Hestia
                </div>
              </SheetDescription>
               <SheetClose asChild>
                <Button type="submit">Save changes</Button>
              </SheetClose> 
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div> */}
        </div>
      </div>
    </div>
  );
}

export default Header;

const items = [
  {
    title: "Home",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "About",
    url: "/about",
    icon: User,
  },
  {
    title: "Experiences",
    url: "/experiences",
    icon: ChartGantt,
  },
  {
    title: "Portfolio",
    url: "/portfolio",
    icon: GalleryVerticalEnd,
  },
  // {
  //   title: "Services",
  //   url: "/services",
  //   icon: HandPlatter,
  // },
  // {
  //   title: "Resources",
  //   url: "/resources",
  //   icon: LibraryBig,
  // },
];

// const socials = [
//   { tag: "Github", icon: Github, link: "https://github.com/Hestia-Arc" },
//   {
//     tag: "LinkedIn",
//     icon: Linkedin,
//     link: "https://www.linkedin.com/in/hestiaarc00",
//   },
//   { tag: "Twitter", icon: Twitter_X, link: "https://twitter.com/arc_hestia00" },
//   { tag: "Mail", icon: Mail, link: "starafolab@gmail.com" },
// ];

//  {/* l-screen logo */}
//         {/* <div className="hidden h-[60px] pt-4 ">
//           <button
//             className="hidden px-2 md:px-3"
//             onClick={() => setMenuOpen(!menuOpen)}
//           >
//             <Menu className="text-cyan-700 w-10" />
//           </button>

//           <Image
//             src="/Platinum-mb-logo.png"
//             width={50}
//             height={50}
//             alt="logo"
//             className=" "
//           />

//           lg
//            <Image
//             src="/Platinum-logo.png"
//             width={150}
//             height={150}
//             alt="logo"
//             className="hidden md:block"
//           />
//         </div> */}
