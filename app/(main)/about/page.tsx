import UiLine from "@/components/ui-line";
import { dmMono } from "@/resources/fonts";
import { FileDownIcon, GithubIcon, LinkedinIcon, X } from "lucide-react";
import Link from "next/link";
import React from "react";

const serviceStyle =
  "h-[55px] md:h-[25%] flex justify-center items-center text-center border-b-[1px] border-p-dark-700";

const socialList = [
  { label: "Github", icon: GithubIcon, link: "https://github.com/Hestia-Arc" },
  {
    label: "LinkedIn",
    icon: LinkedinIcon,
    link: "https://www.linkedin.com/in/hestiaarc00",
  },
  { label: "X", icon: X, link: "https://twitter.com/arc_hestia00" },
];

type SocialInfo = {
  label?: string;
  link?: string;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const SocialCard = ({ info }: { info: SocialInfo }) => {
  const { label, link = "#", icon: Icon } = info;

  return (
    <div className="flex flex-col gap-1 items-center">
      <a
        href={link}
        className="h-[50px] w-[50px] bg-p-white-100 hover:bg-p-white-100/80 rounded-full flex justify-center items-center"
      >
        {Icon ? <Icon className=" text-p-dark-700" /> : null}
      </a>
      <p className="text-[12px] font-oswald text-p-dark-500">{label}</p>
    </div>
  );
};

function page() {
  return (
    <div
      className={` ${dmMono.className} w-full h-full text-p-white-100 bg-p-dark-600 flex flex-col`}
    >
      {/* t */}
      <div className="relative sm:h-[500px] md:h-[300px] lg:h-[320px] px-5 py-5 md:px-16 lg:px-24  ">
        <div
          style={{
            backgroundImage: `url(/mountain-bg.jpg)`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center center",
          }}
          className=" absolute inset-0"
        >
          {" "}
        </div>
        <div className="absolute inset-0 bg-p-dark-400/12" />
        {/* c-bg */}
        <div className="relative h-full flex flex-col md:flex-row">
          <div className="w-full md:w-1/2 relative text-p-white-200 ">
            <div className="md:absolute md:top-1 md:left-0 md:mr-20">
              <div className=" bg-primary/88 px-6 py-6 md:px-[50px] md:py-14 rounded-[2px]">
                <h3 className=" font-oswald font-bold tracking-tighter capitalize text-[28px] md:text-[44px] mb-5">
                  About...
                </h3>
                <div className="pl-1">
                  <p className="cbase-text mb-4">
                    As a driven and detail-oriented software developer
                    (frontend-heavy), adept in building modern, responsive UI
                    and functional web solutions that deliver on your specific
                    needs.
                  </p>
                  <p className="cbase-text">
                    I leverage my experience in building intuitive web
                    interfaces that drive results.
                  </p>
                </div>
              </div>

              <div className="w-full mt-8 pl-1 flex justify-between">
                <div className=" flex gap-4">
                  {socialList?.map((item, i) => (
                    <div key={i}>
                      <SocialCard info={item} />
                    </div>
                  ))}
                </div>

                <div>
                  <Link
                    href="/Afolabi_Esther_Resume.pdf"
                    download="Esther's Cv"
                    style={{ width: "100%" }}
                    className="flex items-center gap-1"
                  >
                    <FileDownIcon className="hidden sm:block" />
                    <button className="h-[42px] cbase-text w-fit mt-1 !text-[14px] hover:text-primary/50">
                      Download <br className="block sm:hidden" /> Resume
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className=" mt-5 md:mt-0 h-[120px] border-t-[1px] border-p-dark-400/50 md:border-none md:h-full w-full md:w-1/2 flex justify-center items-center">
            {/* <div className="flex items-center gap-2 h-full rounded-md w-[180px]">
              <h3 className="text-[52px] font-oswald text-center">3+</h3>
              <p className=" uppercase font-oswald text-[14px] tracking-wider">
                Years Of <br />
                Experience
              </p>
            </div> */}
          </div>
        </div>
      </div>

      {/* d */}
      <div className="w-full pt-5 sm:pt-0 h-[300px] px-0 md:px-24 flex flex-col md:flex-row ">
        <div className="w-1/2"></div>

        <div className="w-full md:w-1/2 px-5  pb-20 md:pb-0 md:px-0 flex flex-col sm:flex-row justify-between ">
          <div className="w-full md:w-[80%] pr-1 py-9 ">
            {/* fr */}
            <div>
              <div className="flex items-center gap-2">
                <UiLine />
                <h4 className=" -mt-3  text-[14px] text-p-dark-500">
                  Frontend
                </h4>
              </div>
              <div className="flex flex-wrap gap-2 cbase-text mt-2">
                {[
                  "Typescript",
                  "React",
                  "Next.js",
                  "TailwindCSS",
                  "Shadcn-UI",
                  "MUI",
                  "React-Native",
                ]?.map((item, i) => (
                  <div key={i} className="">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* bk */}
            <div className=" mt-5">
              <div className="flex items-center gap-2">
                <UiLine />
                <h4 className=" -mt-3  text-[14px] text-p-dark-500">Backend</h4>
              </div>
              <div className="flex flex-wrap gap-2 cbase-text mt-2">
                {["Node.js", "PostgreSQL", "Nest.js", "Prisma ORM"]?.map(
                  (item, i) => (
                    <div key={i} className="">
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* tls */}
            <div className=" mt-5">
              <div className="flex items-center gap-2">
                <UiLine />
                <h4 className=" -mt-3  text-[14px] text-p-dark-500">Tools</h4>
              </div>
              <div className="flex flex-wrap gap-2 cbase-text mt-2">
                {["Git", "Github", "Figma"]?.map((item, i) => (
                  <div key={i} className="">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="w-full sm:w-[180px] bg-[#242524]/50 cbase-text text-p-white-100/60">
            <div className={`${serviceStyle}`}>
              Software
              <br className=" hidden sm:block" /> architecture
            </div>
            <div className={`${serviceStyle}`}>
              Design <br className=" hidden sm:block" /> Principles
            </div>
            <div className={`${serviceStyle}`}>TDD</div>
            {/* <div className={`${serviceStyle}`}>AI & Machine Learning</div> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
