import { Separator } from "@/components/ui/separator";
import { style } from "./projects";
import { Divide } from "lucide-react";
import { useState } from "react";

function About() {
  const [isOpen, setIsOpen] = useState(1);
  return (
    <div className=" h-screen pt-16 pb-1 px-10">
      <div className=" h-[100%] w-full flex items-start gap-14">
        <div className="w-[220px]">
          <div>
            <h5 className=" leading-7 text-title mb-5">Meet me</h5>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolo.
            </p>
          </div>

          {/* btns */}
          <div className="flex flex-col gap-1 mt-14.5">
            <div
              style={{
                backgroundColor: "rgba(130, 36, 227, 0.04)",
                borderBottom: "1px solid rgba(255,255,255, .04)",
                boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
              }}
              className={style}
              onClick={() => setIsOpen(1)}
            >
              Vision
            </div>
            <Separator />
            <div className={style} onClick={() => setIsOpen(2)}>Skills</div>
            <Separator />
            <div className={style} onClick={() => setIsOpen(3)}>Services</div>
            <Separator />
            <div className={style} onClick={() => setIsOpen(4)}>Contact</div>
          </div>

          {/* prev/next */}
          <div></div>
        </div>

        {/* right */}
        <div className="flex-1 h-full ">
          {isOpen === 1 && <Vision />}
          {isOpen === 2 && <Skills />}
          {isOpen === 3 && <Services />}
          {isOpen === 4 && <Contact />}
        </div>
      </div>
    </div>
  );
}

export default About;

const Vision = () => {
  return (
    <div className="w-full h-full flex flex-wrap justify-between ">
      {[
        "Cr-cycle Real Estate CRM",
        "Le_Cadance E-commerce",
        "Mutual Video Application",
        "Subscription Application",
      ]?.map((item, i) => {
        return (
          <div
            key={i}
            className=" w-[48%] h-[45%] rounded flex flex-col gap-2 "
          >
            <div
              key={i}
              className=" w-full h-[80%] rounded "
              style={{
                background: "rgba(9, 15, 21, .3)",
                boxShadow: "0 0 20px rgba(9, 15, 21, .7)",
                border: "1px solid rgba(255, 255, 255, .06)",
                padding: "15px",
                borderRadius: "10px",
                fontSize: "11px",
                color: "rgba(255,255,255,.8)",
                fontWeight: 600,
              }}
            ></div>
            <div
              style={{
                backgroundColor: "rgba(96, 71, 10, 0.05)",
                borderBottom: "1px solid rgba(255,255,255, .04)",
                boxShadow: "0 0 10px rgba(9, 15, 21, .7)",
              }}
              className="h-10 flex items-center px-2"
            >
              {item}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Skills = () => {
  return (
    <div
      className="
        h-full w-full border"
    > skills</div>
  );
};

const Services = () => {
  return (
    <div
      className="
        h-full w-full border"
    >Services</div>
  );
};

const Contact = () => {
  return (
    <div
      className="
        h-full w-full border"
    >Contact</div>
  );
};
