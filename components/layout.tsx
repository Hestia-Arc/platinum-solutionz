import { ReactNode } from "react";
import CustomNavigation from "./CustomNavigation";
import { oswald, quicksand } from "@/resources/utils";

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
      className="min-w-[375px] max-w-[1440px] mx-auto"
    >
      <main
        className={` ${oswald.className} font-[family-name:var(--font-oswald)] h-screen 2xl:h-[700px] relative flex flex-col pt-10 overflow-y-auto lg:overflow-y-hidden overflow-x-hidden antialiased`}
      >
        <CustomNavigation />
        {children}
      </main>
    </div>
  );
}

export default Layout;
