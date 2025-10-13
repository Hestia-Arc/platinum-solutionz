import { ReactNode } from "react";
import CustomNavigation from "../app/(main)/_components/header";
import { didact } from "@/resources/utils";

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
      className="min-w-[320px] max-w-[1440px] mx-auto h-screen 2xl:h-[700px] overflow-hidden relative"
    >
      <div
        className={` ${didact.className} font-[family-name:var(--font-didact)] bg-[#00000050] h-full 2xl:h-[700px] relative flex flex-col pt-10 overflow-y-hidden overflow-x-hidden antialiased`}
        // className={` ${oswald.className} font-[family-name:var(--font-oswald)] bg-[#00000088] h-screen 2xl:h-[700px] relative flex flex-col pt-10 overflow-y-hidden overflow-x-hidden antialiased`}
        style={{
          backgroundImage: `url(/pixel-lines.png)`,
          backgroundRepeat: "repeat",
          backgroundSize: "contain",
          backgroundPosition: "top left",
        }}
      >
        <CustomNavigation />
        {children}
      </div>
      {/* floats */}
      <div className="shape-square">
        <svg
          width="103"
          height="103"
          viewBox="0 0 103 103"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="103" height="103" fill="#233B53" fill-opacity="0.3" />
        </svg>
      </div>
      <div className="shape-square2">
        <svg
          width="103"
          height="103"
          viewBox="0 0 103 103"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="103" height="103" fill="#233B53" fill-opacity="0.3" />
        </svg>
      </div>
      <div className="blob">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path
            fill="#233b5330"
            d="M33.2,-57.1C43.9,-51.4,54,-44.2,59.3,-34.4C64.6,-24.7,65.1,-12.3,67.8,1.6C70.5,15.5,75.4,30.9,72.1,44C68.7,57.1,57.1,67.9,43.7,69.6C30.3,71.4,15.1,64.1,0.5,63.2C-14.1,62.3,-28.3,67.8,-40,65.2C-51.8,62.5,-61.2,51.6,-69.8,39.4C-78.4,27.2,-86.2,13.6,-83.8,1.4C-81.4,-10.8,-68.7,-21.6,-61.2,-35.7C-53.7,-49.8,-51.3,-67.3,-42,-73.7C-32.6,-80.2,-16.3,-75.6,-2.5,-71.3C11.3,-66.9,22.6,-62.8,33.2,-57.1Z"
            transform="translate(100 100)"
          />
        </svg>
      </div>{" "}
    </div>
  );
}

export default Layout;
