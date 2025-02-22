import { Calendar, Home, Search, User } from "lucide-react";
import Link from "next/link";
import React from "react";

function CustomSidebar() {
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

          <div className="flex flex-col gap-5 text-[12px] ">
            {items.map((item) => (
              <div key={item.title}>
                {/* <SidebarMenuButton asChild> */}
                <Link href={item.url} className="flex items-center gap-2">
                  <item.icon />
                  <span>{item.title}</span>
                </Link>
                {/* </SidebarMenuButton> */}
              </div>
            ))}
          </div>
        </div>

        <div>@{date}. Platinum_Hestia</div>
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
    icon: Calendar,
  },
  {
    title: "Resources",
    url: "/resources",
    icon: Search,
  },
];

export const MobileNavigation = () => {
  return (
    <div className="w-full h-[15vh] p-2  block sm:hidden  ">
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
        className="w-full h-full px-3 rounded flex items-center justify-center "
      >
        {/* <div>Platinum Solutionz</div> */}

        <div className="w-full flex justify-between text-[12px] ">
          {items.map((item) => (
            <div key={item.title}>
              {/* <SidebarMenuButton asChild> */}
              <Link href={item.url} className="flex items-center gap-2">
                <item.icon />
                {/* <span>{item.title}</span> */}
              </Link>
              {/* </SidebarMenuButton> */}
            </div>
          ))}
        </div>

        {/* <div>@{date}. Platinum_Hestia</div> */}
      </div>
    </div>
  );
};
