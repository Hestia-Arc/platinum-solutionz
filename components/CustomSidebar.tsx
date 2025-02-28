import {
  GalleryVerticalEnd,
  Github,
  Home,
  Keyboard,
  Linkedin,
  MessageCircleMore,
  Plus,
  Search,
  Settings,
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

function CustomSidebar() {
  const router = useRouter();
  const isActive = (href: string) => router.pathname === href;
  const date = new Date().getFullYear();

  return (
    <div className="w-[200px] p-2 pr-3 rounded hidden sm:block ">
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
        className="w-full h-full p-5 flex flex-col justify-between "
      >
        <div className="flex flex-col gap-5">
          <div>Platinum Solutionz</div>

          <div className="flex flex-col gap-3 text-[12px] ">
            {items.map((item) => (
              <div key={item.title}>
                {/* <SidebarMenuButton asChild> */}
                <Link href={item.url}
                style={isActive(`${item?.url}`) ? activeStyle : {}}
                className="flex items-center gap-2 px-2 py-1 text-stone-400">
                  <item.icon
                    className={isActive(`${item?.url}`) ? "text-cyan-700" : ""}
                  />
                  <span>{item.title}</span>
                </Link>
                {/* </SidebarMenuButton> */}
              </div>
            ))}
          </div>
        </div>

        <div>&copy; {date} Platinum_Hestia</div>
      </div>
    </div>
  );
}

export default CustomSidebar;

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

const activeStyle = {
  backgroundColor: "rgba(0,0,0,0.1)",
  borderBottom: "1px solid rgba(255,255,255,0.07)",
  // boxShadow: "0 10px 40px rgba(9, 15, 21, 0.60)",
  // padding: "10px 8px",
  color: "rgba(255,255,255,.8)",
};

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
