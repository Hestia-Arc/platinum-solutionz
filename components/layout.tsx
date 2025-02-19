import { ReactNode } from "react";
import { SidebarProvider, SidebarTrigger } from "./ui/sidebar";
import AppSidebar from "./app-sidebar";

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <main className="flex">
          {children}
          <SidebarTrigger />
        </main>
      </SidebarProvider>
    </>
  );
}

export default Layout;
