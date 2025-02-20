import { ReactNode } from "react";
import { SidebarProvider, SidebarTrigger } from "./ui/sidebar";
import AppSidebar from "./app-sidebar";

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div
      style={{
        backgroundImage: `url(/chalkboard_screen.jpg)`,
        backgroundRepeat: "repeat",
        backgroundSize: "contain",
      }}
    >
      <SidebarProvider>
        <main className="w-full h-full">{children}</main>
        <SidebarTrigger />
        <AppSidebar />
      </SidebarProvider>
    </div>
  );
}

export default Layout;
