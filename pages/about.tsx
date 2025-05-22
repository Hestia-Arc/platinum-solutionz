import { Button } from "@/components/ui/button";
// import { Award, User } from "lucide-react";
import { useState } from "react";

function About() {
  const [card, setCard] = useState(1);
  const [xCard, setXCard] = useState<typeof expList[0] | undefined>(expList?.[0]);

  return (
    <div
      className={` h-screen relative z-[999] flex justify-center pt-14 pb-2 pr-5 `}
    >
      {/* inner */}
      <div className="w-full h-full flex justify-end gap-28">
        {/* content */}
        <div className=" h-full flex-1 flex flex-col ml-10 pt-3">
          {/* cards top */}
          {card === 1 && (
            <div className=" w-full flex-1 flex  justify-center font-light py-7">
              {/* card agile left */}
              <div className=" flex flex-col justify-center h-full w-[250px] mr-20 border border-[#997e2490] rounded-xs relative ">
                <div className="flex flex-col gap-3 opacity-95 absolute slide-out-to-top-1/2 -right-8 bg-[#202020] p-3 rounded-md">
                  {[
                    { tag: "plan", color: "#B12930" },
                    { tag: "Analysis", color: "#283E6B" },
                    { tag: "design", color: "#0094DB" },
                    { tag: "implement", color: "#0B9E8A" },
                    { tag: "testing", color: "#EBB717" },
                    { tag: "maintenance", color: "#EF8201" },
                  ].map((item, i) => {
                    return (
                      <div
                        key={i}
                        style={{
                          // border: `2px solid ${item?.color}`,
                          backgroundColor: item?.color,
                        }}
                        className={`h-[45px] w-[180px] rounded-xs flex items-center justify-center  p-1 px-2 uppercase text-[11px] `}
                      >
                        {item.tag}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/*  */}
              <div className=" flex-1 h-fit flex flex-col items-center  gap-10 text-[20px]  font-light bg-[#24242495] p-6 rounded">
                <p>
                  As a driven and detail-oriented Frontend Developer, I am
                  dedicated to building functional web solutions that deliver on
                  your specific needs. I leverage my experience in building
                  intuitive web interfaces that drive results.
                </p>

                <p>
                  Adept in building modern, responsive and functional UIs using
                  React, MUI, tailored to specific user needs, ensuring an
                  accessible and seamless experience across all devices.
                </p>
              </div>
            </div>
          )}

          {/* skills */}
          {card === 2 && (
            <div className=" w-full flex-1 flex items-center justify-center gap-10 font-light">
              <div className="flex-1 bg-[#084940] h-full w-[400px]"></div>
            </div>
          )}

          {/* experiences */}
          {card === 3 && (
            <div className=" w-full flex-1 flex  justify-center gap-5 py-7 font-light">
              <div className="w-[200px] flex flex-col gap-4 pr-8 border-r-[1px] border-stone-600 h-full text-[18px]">
                {expList?.map((item, i) => {
                  return <div key={i} onClick={() => setXCard(item)}>{item?.name}</div>;
                })}
              </div>

              {/*  */}
              <div className=" flex-1 flex flex-col  gap-8 bg-[#24242495] p-4 rounded text-[20px] font-light">
                <div>
                  <h3 className="text-[40px] text-[#997e24] font-semibold  ">{xCard?.name}</h3>
                  <p className="text-[16px] text-stone-400">
                    {xCard?.date}
                  </p>
                </div>
                <p>
                  As a driven and detail-oriented Frontend Developer, I am
                  dedicated to building functional web solutions that deliver on
                  your specific needs. I leverage my experience in building
                  intuitive web interfaces that drive results.
                </p>
              </div>
            </div>
          )}

          {/* services */}
          {/* {card === 1 && ( )} */}

          {/* ---------- card agile bottom */}
          {/* <div className="flex -gap-1 py-3 opacity-35">
            {[
              { tag: "plan", color: "#B12930" },
              { tag: "Analysis", color: "#283E6B" },
              { tag: "design", color: "#0094DB" },
              { tag: "implement", color: "#0B9E8A" },
              { tag: "testing", color: "#EBB717" },
              { tag: "maintenance", color: "#EF8201" },
            ].map((item, i) => {
              return (
                <div
                  key={i}
                  style={{
                    // border: `2px solid ${item?.color}`,
                    backgroundColor: item?.color,
                    clipPath:
                      "polygon(75% 0%, 100% 50%, 75% 100%, 0% 100%, 25% 50%, 0% 0%)",
                  }}
                  className={`h-[40px] w-[130px] rounded-md flex items-center justify-center p-1 px-2 uppercase text-[11px] `}
                >
                  {item.tag}
                </div>
              );
            })}
          </div> */}
        </div>

        {/* card3 */}
        <div className=" flex flex-col items-end w-[300px] ml-16">
          <div
            style={
              {
                backgroundColor: "rgba(30, 115, 190, .05)",
                // boxShadow: "0 10px 40px rgba(9, 15, 21, 0.60)",
              }
            }
            className=" h-fit w-[300px] relative border-x-[1px] border-[#30312c] flex flex-col items-center shadow-2xl py-8"

            // className=" h-full w-[300px] bg-[#111111] border border-[#1d1c1c] flex flex-col items-center shadow-2xl py-8 rounded-sm "
          >
            <div className=" absolute top-10 -left-20 flex flex-col justify-center items-end bg-[#202020] h-[80px] w-[130px] px-3 rounded">
              <h6 className=" text-[16px] opacity-65">
                {card === 1 ? "A little" : "My"}
              </h6>
              <h4 className=" text-[22px] text-[#997e24]">
                {card === 1 && "ABOUT ME"}
                {card === 2 && "SKILLS"}
                {card === 3 && "EXPERIENCES"}
                {card === 4 && "SERVICES"}
                {card === 5 && "CONTACT"}
              </h4>
            </div>

            {/* top */}
            <div className=" flex flex-col items-center">
              <div className=" border border-stone-800 rounded-full p-1  antialiased">
                <div className="bg-cyan-900 h-[150px] w-[150px] shadow-2xl rounded-full"></div>
              </div>

              <div className=" text-center">
                <h3 className=" uppercase text-[26px]"> Afolabi Esther</h3>
                <div>Creative Front-end Developer</div>
              </div>
            </div>
          </div>
          {/*  */}
          <div className=" w-[300px] flex flex-col items-end gap-1 pr-2 text-[18px] mt-10">
            <Button variant="ghost" onClick={() => setCard(1)}>
              Intro
            </Button>
            <Button variant="ghost" onClick={() => setCard(2)}>
              Skills
            </Button>
            <Button variant="ghost" onClick={() => setCard(3)}>
              Experiences
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;

//  {/* ----------- content */}
//  <div className="relative flex-1">
//

//  {/*  */}
//  <div className=" mt-20">
//    <h3
//      className={`text-[30px] leading-10 opacity-40  ${mont.variable} font-[family-name:var(--font-mont)] `}
//    >
//      A little bit{" "}
//    </h3>
//    <h4
//      className={` ${mont.variable} font-[family-name:var(--font-mont)] leading-10  text-[40px] tracking-widest  `}
//    >
//      about me
//    </h4>
//  </div>

//  {/*  */}
//  <div
//   style={{
//    backgroundColor: "rgba(26, 178, 135, 0.08)",
//    borderBottom: "1px solid rgba(255,255,255, .04)",
//    boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
//  }}
//  className="w-[50%] h-[65%] mt-10 rounded-md"></div>
// </div>

// const navStyle = "text-[12px] h-8 bg-transparent";

// const Vision = () => {
//   return (
//     <div className="w-full h-full flex flex-wrap justify-between ">
//       {[
//         "Cr-cycle Real Estate CRM",
//         "Le_Cadance E-commerce",
//         "Mutual Video Application",
//         "Subscription Application",
//       ]?.map((item, i) => {
//         return (
//           <div
//             key={i}
//             className=" w-[48%] h-[45%] rounded flex flex-col gap-2 "
//           >
//             <div
//               key={i}
//               className=" w-full h-[80%] rounded "
//               style={{
//                 background: "rgba(9, 15, 21, .3)",
//                 boxShadow: "0 0 20px rgba(9, 15, 21, .7)",
//                 border: "1px solid rgba(255, 255, 255, .06)",
//                 padding: "15px",
//                 borderRadius: "10px",
//                 fontSize: "11px",
//                 color: "rgba(255,255,255,.8)",
//                 fontWeight: 600,
//               }}
//             ></div>
//             <div
//               style={{
//                 backgroundColor: "rgba(96, 71, 10, 0.05)",
//                 borderBottom: "1px solid rgba(255,255,255, .04)",
//                 boxShadow: "0 0 10px rgba(9, 15, 21, .7)",
//               }}
//               className="h-10 flex items-center px-2"
//             >
//               {item}
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// const Skills = () => {
//   return (
//     <div
//       className="
//         h-full w-full border"
//     >
//       {" "}
//       skills
//     </div>
//   );
// };

// const Services = () => {
//   return (
//     <div
//       className="
//         h-full w-full border"
//     >
//       Services
//     </div>
//   );
// };

// const Contact = () => {
//   return (
//     <div
//       className="
//         h-full w-full border"
//     >
//       Contact
//     </div>
//   );
// };

const expList = [
  {
    name: "Netware Innovative Labs",
    date: "April 2024 - Present",
    info: "",
  },
  {
    name: "Huygensoft Limited",
    date: "October 2022 - February 2024",
    info: "",
  },
]