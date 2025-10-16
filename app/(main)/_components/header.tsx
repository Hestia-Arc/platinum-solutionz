"use client";

import {
  GalleryVerticalEnd,
  // Github,
  Home,
  Menu,
  // Linkedin,
  // Mail,
  Search,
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
      className={` w-full md:h-full md:w-[14%] fixed top-0 left-0 border md:pl-[14px] md:py-12 tracking-wide transition-all duration-500 `}
    >
      <div className="relative flex flex-row md:flex-col bg-white rounded-[2px]">
        {/* l-screen logo */}
        <div className=" h-[60px] overflow-hidden md:h-full flex md:flex-col-reverse items-center md:gap-2">
          <button
            className=" px-2 md:px-3"
            onClick={() => setSideMenuOpen(!sideMenuOpen)}
          >
            <Menu className="text-cyan-700 w-10" />
          </button>

          {/* mobile */}
          <Image
            src="/Platinum-mb-logo.png"
            width={50}
            height={50}
            alt="logo"
            className=" ml-[-12px] md:hidden"
          />

          {/* lg */}
          <Image
            src="/Platinum-logo.png"
            width={150}
            height={150}
            alt="logo"
            className="hidden md:block"
          />
        </div>

        {/* l-screen nav */}
        <div
          style={{
            fontSize: "14px",
            color: "rgba(255,255,255,.8)",
          }}
          className=" hidden lg:flex flex-col gap-4 mt-6 mb-5"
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

        {/* mb btn */}
        <div className=" md:hidden">
          <button className="">Mail me</button>
        </div>

        {/* mb nav */}
        {sideMenuOpen && (
          <div className="absolute top-[80%] h-screen pr-10">
            <div
              style={{
                fontSize: "14px",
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
    icon: Home,
  },
  {
    title: "About",
    url: "/about",
    icon: User,
  },
  {
    title: "Experiences",
    url: "/experiences",
    icon: User,
  },
  {
    title: "Portfolio",
    url: "/portfolio",
    icon: GalleryVerticalEnd,
  },
  {
    title: "Services",
    url: "/services",
    icon: Search,
  },
  {
    title: "Resources",
    url: "/resources",
    icon: Search,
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
