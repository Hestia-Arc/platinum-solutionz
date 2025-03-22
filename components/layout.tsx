import { ReactNode } from "react";
import CustomNavigation from "./CustomNavigation";
import { quicksand } from "@/resources/utils";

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

        fontSize: "12px",
        color: "rgba(255,255,255,.8)",
      }}
      
    >
      <main
        className={` ${quicksand.className} font-[family-name:var(--font-sand)] tracking-wider h-screen relative flex flex-col  overflow-y-auto lg:overflow-y-hidden overflow-x-hidden antialiased`}
      >
        <CustomNavigation />
        {children}
      </main>
    </div>
  );
}

export default Layout;
