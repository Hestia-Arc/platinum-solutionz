"use client";

import {
  LayoutDashboard,
  GalleryVerticalEnd,
  ChartGantt,
  HandPlatter,
  LibraryBig,
  // Github,
  Home,
  Menu,
  // Linkedin,
  // Mail,
  User,
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

import // Twitter_X
"@/resources/utils";
import { usePathname } from "next/navigation";
import Image from "next/image";

function Header() {
  const pathname = usePathname();
  const [sideMenuOpen, setSideMenuOpen] = useState(false);

  return (
    <div
      className={`z-[999] w-full h-[65px] overflow-x-hidden text-[15px] px-5 md:px-24 border-t-[1px] border-p-dark-500/20 flex bg-p-dark-600 `}
    >
      <div className="relative h-full w-full flex justify-between ">
        {/* l-screen logo */}
        <div className="hidden h-[60px] pt-4 ">
          <button
            className="hidden px-2 md:px-3"
            onClick={() => setSideMenuOpen(!sideMenuOpen)}
          >
            <Menu className="text-cyan-700 w-10" />
          </button>

          <Image
            src="/Platinum-mb-logo.png"
            width={50}
            height={50}
            alt="logo"
            className=" "
          />

          {/* lg */}
          {/* <Image
            src="/Platinum-logo.png"
            width={150}
            height={150}
            alt="logo"
            className="hidden md:block"
          /> */}
        </div>

        {/* l-screen nav */}
        <div
          style={{
            color: "rgba(255,255,255,.8)",
          }}
          className=" flex gap-3"
        >
          {items.map((item) => {
            return (
              <Link
                key={item.title}
                href={item.url}
                className={` h-[52px] capitalize px-4 pt-4 pb-1 flex items-center gap-1 font-oswald text-[15px] ${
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

          {/* <div>&copy; {date} Platinum_Hestia</div> */}
        </div>

        <div className="h-[52px] pt-4 flex items-center gap-1 text-primary ">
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

          <div className="flex flex-col">
            <div className="text-[11px]">Got a project?</div>
            <a href="mailto:starafolab@gmail.com" className="text-p-white-100 ">
              starafolab@gmail.com
            </a>
          </div>
        </div>

        {/* mb btn */}
        <div className=" pr-3 hidden">
          <button className=" text-cyan-800 font-oswald text-[16px]">
            Starafolab@gmail.com
          </button>
        </div>

        {/* mb nav */}
        {sideMenuOpen && (
          <div className="absolute top-[100%] z-[99999] h-screen">
            <div
              style={{
                fontSize: "16px",
                color: "rgba(255,255,255,.8)",
              }}
              className=" h-full w-full bg-white md:hidden lg:flex flex-col gap-4 pt-6 "
            >
              {items.map((item) => {
                return (
                  <Link
                    key={item.title}
                    href={item.url}
                    className={` h-[40px] capitalize px-4 flex items-center gap-1 font-oswald text-[16px] ${
                      pathname === item.url
                        ? "text-white bg-cyan-700"
                        : "text-cyan-700"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span className=" mt-[2px]">{item.title}</span>
                  </Link>
                );
              })}

              {/* <div>&copy; {date} Platinum_Hestia</div> */}
            </div>
          </div>
        )}

        {/* -- */}
        <div
          style={
            {
              // flexDirection: isOpen ? "row" : "column",
            }
          }
          className="hidden gap-3 px-4  h-[45px] bg-cyan-950 uppercase rounded-lg "
        >
          {/* l-screen sheet */}
          <div className="  antialiased">
            {/* <Sheet>
            <SheetTrigger asChild>
              <button>
                <PencilRuler className=" h-4 w-4" />{" "}
              </button>
            </SheetTrigger>
            <SheetContent
              className={`${didact.className} font-[family-name:var(--font-didact)] pt-16 w-[300px] z-[9999999999] border-stone-800`}
            >
              <SheetHeader className=" flex flex-col ">
                <SheetTitle>Welcome!</SheetTitle>
                <SheetDescription className=" ">
                  Let&apos;s work together. <br /> <br /> I am dedicated to
                  building functional web solutions that deliver on your
                  specific needs.
                </SheetDescription>
              </SheetHeader>

              <SheetFooter>
                <div className=" flex flex-col items-end gap-3">
                  {socials?.map((item, i) => {
                    return (
                      <a
                        href={
                          item
                            ? item.tag === "Mail"
                              ? `mailto:${item.link}`
                              : item.link
                            : "#"
                        }
                        key={i}
                        className="w-[55%] flex items-center gap-3 "
                      >
                        {item && <item.icon color="#555" />}
                        <div className="text-[12px]">
                          {item
                            ? item.tag === "Mail"
                              ? "Mail me"
                              : `Follow on ${item.tag}`
                            : ""}
                        </div>
                      </a>
                    );
                  })}
                </div>
                <div className="relative mt-5 h-[100px] flex justify-end items-center">
                  <div
                    style={{ backgroundColor: primaryColor }}
                    className="absolute top-0 left-0 z-[999] border-[1px] border-stone-700 rounded-full h-[100px] w-[100px]"
                  >
                    <Image
                      src={"/dev_picture.jpg"}
                      alt="Dev's Picture"
                      fill
                      style={{ objectFit: "cover" }}
                      className="bg-cyan-900 rounded-full"
                    />
                  </div>
                  <div className="h-[70px] w-[65%] p-2 text-[18px] flex flex-col justify-center items-end  border-t-[1px] border-b-[1px] border-stone-700 ">
                    <h4
                      className={`${didact.className} font-[family-name:var(--font-didact)] uppercase text-[14px]`}
                    >
                      Afolabi Esther
                    </h4>
                    <p
                      className={`${didact.className} font-[family-name:var(--font-didact)] text-[12px] text-right text-stone-500`}
                    >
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
          </Sheet> */}
          </div>
          <button>
            <Home className=" h-5 w-5" />
          </button>
          {/* <button>
          <User className=" h-5 w-5" />
        </button>
        <button>
          <User className=" h-5 w-5" />
        </button> */}
        </div>

        {/* mobile sheet */}
        {/* <div className=" absolute top-0 right-0 w-[60px] h-[60px] flex lg:hidden justify-center items-center rounded-bl-xs bg-[#24242480] uppercase rounded-xs  antialiased">
        <Sheet>
          <SheetTrigger asChild>
            <button>
              <SheetIcon color={primaryColor} />{" "}
            </button>
          </SheetTrigger>
          <SheetContent
            className={`${didact.className} font-[family-name:var(--font-didact)] pt-10 w-[300px] z-[9999999999] border-stone-800`}
          >
            <SheetHeader className="">
              <SheetDescription className=" ">
                Let&apos;s work together. <br /> <br /> I am dedicated to
                building functional web solutions that deliver on your specific
                needs.
              </SheetDescription>
            </SheetHeader>
            <div className="flex flex-col px-4">
              {items?.map((link, i) => {
                return (
                  <SheetClose key={i} asChild>
                    <Link
                      href={link.url}
                      className="flex items-center gap-3 py-3 px-1 rounded hover:bg-[#24242490]"
                    >
                      <link.icon color={primaryColor} />
                      <div className="text-[#f5f5f5]">{link.title}</div>
                    </Link>
                  </SheetClose>
                );
              })}
            </div>
            <SheetFooter>
              <div className="-mb-2 pr-0.5 flex items-center justify-end gap-2 ">
                {socials?.map((item, i) => {
                  return (
                    <a
                      href={
                        item
                          ? item.tag === "Mail"
                            ? `mailto:${item.link}`
                            : item.link
                          : "#"
                      }
                      key={i}
                      className=" flex items-center gap-3"
                    >
                      {item && (
                        <item.icon color={primaryColor} className="h-5 w-5" />
                      )}
                    </a>
                  );
                })}
              </div>
              <div className="relative h-[100px] flex justify-end items-center">
                <div
                  style={{ backgroundColor: primaryColor }}
                  className="absolute top-0 left-0 z-[999] border-[1px] border-stone-700 rounded-full h-[100px] w-[100px]"
                >
                  {" "}
                  <Image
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
  {
    title: "Services",
    url: "/services",
    icon: HandPlatter,
  },
  {
    title: "Resources",
    url: "/resources",
    icon: LibraryBig,
  },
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
