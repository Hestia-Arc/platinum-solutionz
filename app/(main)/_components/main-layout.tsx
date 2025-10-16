import Header from "@/app/(main)/_components/header";

import { ReactNode } from "react";

const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div
      style={{
        backgroundImage: `url(/chalkboard_screen.jpg)`,
        backgroundRepeat: "repeat",
        backgroundSize: "contain",

        fontSize: "12px",
        color: "rgba(255,255,255,.8)",
      }}
      className="h-screen w-full overflow-hidden"
    >
      <div
        style={{
          backgroundImage: `url(/pixel-lines.png)`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className=" h-screen overflow-hidden"
      >
        <Header />
        <main className=" h-full md:flex-1 py-16 md:ml-48">{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;
