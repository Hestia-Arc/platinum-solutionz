import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Calendar, Home, Search, User } from "lucide-react";
import Link from "next/link";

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
    
  ]

function AppSidebar() {
  return (
    <Sidebar side="right" collapsible="icon"
    // style={{
    //   backgroundColor: "rgba(96, 71, 10, 0.05)",
    //       borderBottom:"1px solid rgba(255,255,255, .04)",
    //       boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
    // }}
    className="!bg-stone-500" >
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
                <SidebarMenu>
                {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
          <div
          style={{
            background: "rgba(9, 15, 21, .3)",
            boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
            border: "1px solid rgba(255, 255, 255, .04)",
            padding: "15px",
            borderRadius: "10px",
            fontSize: "11px",
            color: "rgba(255,255,255,.8)",
            fontWeight: 600,
          }}
          className="min-h-10 min-w-10 "
        >
          Copyrights @ 2024. Platinum_Hestia
        </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

export default AppSidebar;
