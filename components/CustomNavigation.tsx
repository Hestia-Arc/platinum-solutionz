"use client";
import {
  AlignJustifyIcon,
  CreditCard,
  GalleryVerticalEnd,
  Github,
  Home,
  Keyboard,
  Linkedin,
  MessageCircleMore,
  Plus,
  Search,
  Settings,
  SheetIcon,
  User,
  Users,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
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

function CustomNavigation() {
  const router = useRouter();
  // const isActive = (href: string) => router.pathname === href;
  const isActive = (href: string) => router.asPath === href;
  // const date = new Date().getFullYear();

  return (
    <div className="absolute top-0 left-0 right-0 w-full bg-[#131212] z-[9999] h-[55px] lg:h-[60px] tracking-wide pr-[52px] lg:pr-24 flex items-center justify-end ">
      <div className=" absolute top-0 left-0 w-[100px] h-[80px] flex justify-center items-center lg:hidden rounded-bl-xs bg-cyan-950 uppercase antialiased">
        pcodecore
      </div>

      {/* l-screen */}
      <div className=" absolute top-0 left-0 w-[170px] h-[90px] hidden lg:flex justify-center items-center rounded-bl-xs bg-cyan-950 uppercase antialiased">
        platinum <br /> codecore
      </div>

      <div className="block lg:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className=" hover:bg-amber-300 opacity-60 rounded-xs"
            >
              <AlignJustifyIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 bg-[#313021] text-[#ff]">
            <DropdownMenuLabel>Navigation</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <User />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCard />
                <span>Billing</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings />
                <span>Settings</span>
                {/* <DropdownMenuShortcut>⌘S</DropdownMenuShortcut> */}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Keyboard />
                <span>Keyboard shortcuts</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Users />
                <span>Team</span>
              </DropdownMenuItem>
              {/* <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <UserPlus />
              <span>Invite users</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <Mail />
                  <span>Email</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <MessageSquare />
                  <span>Message</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <PlusCircle />
                  <span>More...</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub> */}
              <DropdownMenuItem>
                <Plus />
                <span>New Team</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
          </DropdownMenuContent>
        </DropdownMenu>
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

      {/* sheet */}
      <div className=" absolute top-0 right-0 w-[50px] h-[60px] flex justify-center items-center rounded-bl-xs bg-cyan-950 uppercase rounded-xs antialiased">
        <Sheet>
          <SheetTrigger asChild>
            <button>
              <SheetIcon />{" "}
            </button>
          </SheetTrigger>
          <SheetContent className="pt-16 w-[300px] ">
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

// const activeStyle = {
//   backgroundColor: "rgba(0,0,0,0.1)",
//   borderBottom: "1px solid rgba(255,255,255,0.07)",
//   // boxShadow: "0 10px 40px rgba(9, 15, 21, 0.60)",
//   // padding: "10px 8px",
//   color: "rgba(255,255,255,.8)",
// };

export const MobileNavigation = () => {
  return (
    <div className="w-full h-[65px] p-2 block sm:hidden  ">
      <div
        style={{
          fontWeight: "bold",
          fontSize: "11px",
          color: "rgba(255,255,255,.8)",
          backgroundColor: "rgba(30, 115, 190, 0.07)",
          borderBottom: "1px solid rgba(255,255,255, .04)",
          borderTop: "1px solid rgba(255,255,255, .04)",
          boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
        }}
        className="w-full h-full rounded pl-5  flex items-center justify-between "
      >
        {items.map((item) => (
          <div key={item.title}>
            <Link href={item.url} className="flex items-center  ">
              <item.icon />
            </Link>
            {/* </SidebarMenuButton> */}
          </div>
        ))}

        {/* socials */}
        <div
          style={{
            backgroundColor: "rgba(130, 36, 227, 0.04)",
            borderBottom: "1px solid rgba(255,255,255, .04)",
            boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
          }}
          className="h-full w-12 flex items-center justify-center "
        >
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              {/* <Button variant="outline"> */}
              <MessageCircleMore />
              {/* </Button> */}
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Socials</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Linkedin />
                  <span>LinkedIn</span>
                  {/* <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut> */}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Github />
                  <span>GitHub</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings />
                  <span>Settings</span>
                  {/* <DropdownMenuShortcut>⌘S</DropdownMenuShortcut> */}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Keyboard />
                  <span>Keyboard shortcuts</span>
                  {/* <DropdownMenuShortcut>⌘K</DropdownMenuShortcut> */}
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Users />
                  <span>Team</span>
                </DropdownMenuItem>
                {/* <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <UserPlus />
              <span>Invite users</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem>
                  <Mail />
                  <span>Email</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <MessageSquare />
                  <span>Message</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <PlusCircle />
                  <span>More...</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub> */}
                <DropdownMenuItem>
                  <Plus />
                  <span>New Team</span>
                  {/* <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut> */}
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
            </DropdownMenuContent>
          </DropdownMenu>
          {/*  */}
        </div>

        {/* <div>@{date}. Platinum_Hestia</div> */}
      </div>
    </div>
  );
};

//  {/* {items.map((item) => (
//             <div key={item.title}>
//               {/* <SidebarMenuButton asChild> */}
//               <Link
//                 href={item.url}
//                 style={isActive(`${item?.url}`) ? activeStyle : {}}
//                 className="flex items-center gap-2 px-2 py-1 text-stone-400"
//               >
//                 <item.icon
//                   className={isActive(`${item?.url}`) ? "text-cyan-700" : ""}
//                 />
//                 <span style={isActive(`${item?.url}`) ? {display: "block"} : {display: "none"}}>{item.title}</span>
//               </Link>
//             </div>
//           ))} */}
