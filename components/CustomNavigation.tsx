"use client";
import {
  Code2,
  GalleryVerticalEnd,
  Github,
  Home,
  Linkedin,
  Mail,
  Search,
  SheetIcon,
  User,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/router";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

import { didact, oswald, primaryColor, Twitter_X } from "@/resources/utils";
import Image from "next/image";

function CustomNavigation() {
  const router = useRouter();
  // const isActive = (href: string) => router.pathname === href;
  const isActive = (href: string) => router.asPath === href;

  return (
    <div
      className={`${didact.className} font-[family-name:var(--font-didact)] absolute top-0 left-0 right-0 w-full bg-[#131212] z-[9999] h-[60px]  tracking-wide pr-[52px] lg:pr-24 flex items-center justify-end `}
    >
      <div className=" absolute top-0 left-0 w-[120px] h-[70px] flex justify-center items-center gap-1 lg:hidden rounded-bl-xs bg-cyan-950 uppercase antialiased">
        <Code2 />
        <h3>
          <div
            style={{
              color: primaryColor,
            }}
            className={` !${didact.className} !font-[family-name:var(--font-didact)] font-semibold text-[15px] tracking-normal `}
          >
            platinum
          </div>
          <div className="font-light text-[12px] tracking-wider opacity-85 -mt-2">
            solutionz
          </div>
        </h3>
      </div>

      {/* l-screen logo */}
      <div className=" absolute top-0 left-0 w-[170px] h-[90px] hidden lg:flex gap-2 justify-center items-center rounded-bl-xs bg-cyan-950 uppercase antialiased">
        <Code2 />
        <h3>
          <div
            style={{
              color: primaryColor,
            }}
            className={` ${didact.className} font-[family-name:var(--font-didact)] font-extrabold text-[18px] tracking-normal `}
          >
            platinum
          </div>
          <div
            className={`${oswald.className} font-[family-name:var(--font-oswald)] font-light text-[15px] tracking-widest opacity-85 -mt-2`}
          >
            solutionz
          </div>
        </h3>
      </div>

      {/* l-screen nav */}
      <div
        style={{
          fontSize: "11px",
          color: "rgba(255,255,255,.8)",
        }}
        className="min-w-10 h-full hidden lg:flex items-center gap-8  "
      >
        {items.map((item) => {
          return (
            <>
              {!isActive(`${item?.url}`) && (
                <div key={item.title}>
                  <Link
                    href={item.url}
                    // style={isActive(`${item?.url}`) ? activeStyle : {}}
                    // className="flex items-center gap-2 px-2 py-1 text-stone-400"
                    className={`uppercase ${
                      isActive(item.url) ? "text-cyan-700" : ""
                    }`}
                  >
                    {/* <item.icon
    className={isActive(`${item?.url}`) ? "text-cyan-700" : ""}
  /> */}
                    <span>{item.title}</span>
                  </Link>
                </div>
              )}
            </>
          );
        })}

        {/* <div>&copy; {date} Platinum_Hestia</div> */}
      </div>

      {/* l-screen sheet */}
      <div className=" hidden lg:flex absolute top-0 right-0 w-[50px] h-[60px] justify-center items-center rounded-bl-xs bg-cyan-950 uppercase rounded-xs  antialiased">
        <Sheet>
          <SheetTrigger asChild>
            <button>
              <SheetIcon />{" "}
            </button>
          </SheetTrigger>
          <SheetContent
            className={`${didact.className} font-[family-name:var(--font-didact)] pt-16 w-[300px] z-[9999999999] border-stone-800`}
          >
            <SheetHeader className=" flex flex-col ">
              <SheetTitle>Welcome!</SheetTitle>
              <SheetDescription className=" ">
                Let&apos;s work together. <br /> <br /> I am dedicated to
                building functional web solutions that deliver on your specific
                needs.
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
              {/* <SheetClose asChild>
                <Button type="submit">Save changes</Button>
              </SheetClose> */}
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      {/* mobile sheet */}
      <div className=" absolute top-0 right-0 w-[60px] h-[60px] flex lg:hidden justify-center items-center rounded-bl-xs bg-[#24242480] uppercase rounded-xs  antialiased">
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
              {/* <SheetTitle>Welcome!</SheetTitle> */}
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
                > <Image
                                    src={"/dev_picture.jpg"}
                                    alt="Dev's Picture"
                                    fill
                                    style={{ objectFit: "cover" }}
                                    className="bg-cyan-900 rounded-full"
                                  /></div>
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
              {/* <SheetClose asChild>
                <Button type="submit">Save changes</Button>
              </SheetClose> */}
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}

export default CustomNavigation;

const items = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "About",
    url: "/about",
    icon: User,
  },
  {
    title: "Projects",
    url: "/projects",
    icon: GalleryVerticalEnd,
  },
  {
    title: "Resources",
    url: "/resources",
    icon: Search,
  },
];

const socials = [
  { tag: "Github", icon: Github, link: "https://github.com/Hestia-Arc" },
  {
    tag: "LinkedIn",
    icon: Linkedin,
    link: "https://www.linkedin.com/in/hestiaarc00",
  },
  { tag: "Twitter", icon: Twitter_X, link: "https://twitter.com/arc_hestia00" },
  { tag: "Mail", icon: Mail, link: "starafolab@gmail.com" },
];
