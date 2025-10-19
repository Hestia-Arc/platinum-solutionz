import UiLine from "@/components/ui-line";
import { GithubIcon, LinkedinIcon, X } from "lucide-react";
import React from "react";

const serviceStyle =
  "h-[25%] flex justify-center items-center border-b-[1px] border-p-dark-700";

const socialList = [
  { label: "Github", icon: GithubIcon, link: "" },
  { label: "LinkedIn", icon: LinkedinIcon, link: "" },
  { label: "X", icon: X, link: "" },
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
        className="h-[50px] w-[50px] bg-p-white-100 rounded-full flex justify-center items-center"
      >
        {Icon ? <Icon className=" text-p-dark-700" /> : null}
      </a>
      <p className="text-[12px] font-oswald text-p-dark-500">{label}</p>
    </div>
  );
};

function page() {
  return (
    <div className="w-full h-full bg-p-dark-600 flex flex-col">
      {/* t */}
      <div className="relative px-10 md:px-24 flex-1 ">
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
        <div className="relative h-full flex justify-between">
          <div className="w-1/2 relative text-p-white-200 ">
            <div className="absolute top-10 left-0 mr-20">
              <div className=" bg-primary/88 px-[50px] py-14 rounded-[2px]">
                <h3 className=" font-oswald font-bold tracking-tighter capitalize text-[28px] md:text-[44px] mb-5">
                  About...
                </h3>
                <div className="pl-1">
                  <p className="cbase-text mb-4">
                    As a driven and detail-oriented software developer, adept in
                    building modern, responsive UI and functional web solutions
                    that deliver on your specific needs.
                  </p>
                  <p className="cbase-text">
                    I leverage my experience in building intuitive web
                    interfaces that drive results.
                  </p>
                </div>
              </div>

              <div className="mt-8 pl-1 flex gap-4">
                {socialList?.map((item, i) => (
                  <div key={i}>
                    <SocialCard info={item} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="h-full w-1/2 flex justify-center items-center">
            <div className="hidden  items-center gap-2 h-full rounded-md w-[180px]">
              <h3 className="text-[52px] font-oswald text-center">3+</h3>
              <p className=" uppercase font-oswald text-[14px] tracking-wider">
                Years Of <br />
                Experience
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* d */}
      <div className="w-full h-[300px] px-10 md:px-24 flex gap-1 justify-end">
        <div className="w-[350px] py-9 ">
          <UiLine />
          <h4 className=" font-oswald text-[24px]">Skills</h4>

          <div className="flex flex-col gap-2 cbase-text mt-4">
            {[
              "Typescript",
              "React",
              "Nestjs",
              "Prisma ORM",
              "TailwindCSS",
              "Shadcn UI",
            ]?.map((item, i) => (
              <div key={i} className="">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="w-[250px] bg-[#242524]/50 cbase-text text-p-white-100/60">
          <div className={`${serviceStyle}`}>Frontend development</div>
          <div className={`${serviceStyle}`}>Backend development</div>
          <div className={`${serviceStyle}`}>Mobile development</div>
          <div className={`${serviceStyle}`}>AI & Machine Learning</div>
        </div>
      </div>
    </div>
  );
}

export default page;
