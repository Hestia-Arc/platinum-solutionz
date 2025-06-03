"use client";
import {
  GalleryVerticalEnd,
  Github,
  Home,
  Linkedin,
  Mail,
  Search,
  SheetIcon,
  Twitter,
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
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { oswald } from "@/resources/utils";

function CustomNavigation() {
  const router = useRouter();
  // const isActive = (href: string) => router.pathname === href;
  const isActive = (href: string) => router.asPath === href;
  // const date = new Date().getFullYear();

  return (
    <div className={` absolute top-0 left-0 right-0 w-full bg-[#131212] z-[9999] h-[60px]  tracking-wide pr-[52px] lg:pr-24 flex items-center justify-end `}>
      <div className=" absolute top-0 left-0 w-[100px] h-[70px] flex justify-center items-center lg:hidden rounded-bl-xs bg-cyan-950 uppercase antialiased">
        pcodecore
      </div>

      {/* l-screen logo */}
      <div className=" absolute top-0 left-0 w-[170px] h-[90px] hidden lg:flex justify-center items-center rounded-bl-xs bg-cyan-950 uppercase antialiased">
        platinum <br /> codecore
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
          <SheetContent className="pt-16 w-[300px] z-[9999999999] ">
            <SheetHeader className="">
              <SheetTitle>Edit profile</SheetTitle>
              <SheetDescription>
                Make changes to your profile here. Click save when you are done.
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input id="name" value="Pedro Duarte" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="username" className="text-right">
                  Username
                </Label>
                <Input id="username" value="@peduarte" className="col-span-3" />
              </div>
            </div>
            <SheetFooter>
              <SheetClose asChild>
                <Button type="submit">Save changes</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      {/* mobile sheet */}
      <div className=" absolute top-0 right-0 w-[60px] h-[60px] flex lg:hidden justify-center items-center rounded-bl-xs bg-[#24242480] uppercase rounded-xs  antialiased">
        <Sheet>
          <SheetTrigger asChild>
            <button>
              <SheetIcon color="#997e24" />{" "}
            </button>
          </SheetTrigger>
          <SheetContent className={`${oswald.className} !font-[family-name:var(--font-oswald)] pt-10 w-[300px] z-[9999999999] border-stone-800`}>
            <SheetHeader className="">
              {/* <SheetTitle>Navigation</SheetTitle> */}
              <SheetDescription>Explore my world!</SheetDescription>
            </SheetHeader>
            <div className="flex flex-col px-4">
              {items?.map((link, i) => {
                return (
                  <SheetClose key={i} asChild>
                    <Link
                      href={link.url}
                      className="flex items-center gap-3 py-3 px-1 rounded hover:bg-[#24242490]"
                    >
                      <link.icon color="#997e24" />
                      <div>{link.title}</div>
                    </Link>
                  </SheetClose>
                );
              })}
            </div>
            <SheetFooter>
              <div className=" flex items-center justify-end gap-3">
                <Github color="#555"/>
                <Linkedin color="#555"/>
                {/* <MessageCircleMore/> */}
                <Twitter color="#555"/>
                <Mail color="#555"/>
              </div>
              <div className="relative h-[100px] flex justify-end items-center">
                <div className="absolute top-0 left-0 z-[999] bg-[#997e24] border-[1px] border-stone-700 rounded-full h-[100px] w-[100px]"></div>
                <div className="h-[70px] w-[65%] p-2 text-[18px] flex flex-col justify-center items-end  border-t-[1px] border-b-[1px] border-stone-700 ">
                  <h4 className={` uppercase text-[14px]`}>Afolabi Esther</h4>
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



