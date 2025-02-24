import { ReactNode } from "react";
// import { SidebarProvider, SidebarTrigger } from "./ui/sidebar";
// import AppSidebar from "./app-sidebar";
import CustomSidebar, { MobileNavigation } from "./CustomSidebar";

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

        fontWeight: "bold",
        fontSize: "12px",
        color: "rgba(255,255,255,.8)",
      }}
      className="flex flex-col sm:flex-row h-screen"
    >
      {/* <SidebarProvider> */}
      <main className="sm:flex-1 h-[89vh] sm:h-[100vh] overflow-y-auto overflow-x-hidden">
        {children}
      </main>

      <CustomSidebar />
      <MobileNavigation />
      {/* <SidebarTrigger /> */}
      {/* <AppSidebar /> */}
      {/* </SidebarProvider> */}
    </div>
  );
}

export default Layout;
