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
      className="relative h-screen w-full overflow-hidden"
    >
      <div
        style={{
          backgroundImage: `url(/pixel-lines.png)`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className=" absolute inset-0"
      >
        {" "}
      </div>
      {/* <div className="absolute inset-0 bg-[#121212]/62" /> */}

      <Header />
      <main className=" h-[80vh] md:h-full p-3 md:p-0 md:flex-1 pt-20 md:py-16 md:ml-48">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
