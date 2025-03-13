import { SvgChainVertical } from "@/components/SvgChain";
import { Montserrat } from "next/font/google";
import { Button } from "@/components/ui/button";

export const mont = Montserrat({
  variable: "--font-mont",
  weight: "700",
  subsets: ["latin"],
});

function About() {
  // const [isOpen, setIsOpen] = useState(1);
  return (
    <div className={` ${mont.variable} font-[family-name:var(--font-mont)] h-screen relative flex gap-10 pl-20 pr-5 py-3`}>
      <div className=" absolute top-[-8%] bottom-0 left-[-6%] z-[-0]">
        <SvgChainVertical />
      </div>
      <div
        style={{
          backgroundColor: "rgba(30, 115, 190, 0.01)",
          boxShadow: "0 10px 40px rgba(9, 15, 21, 0.60)",
        }}
        className=" h-full w-[300px] flex "
      ></div>

      {/* ----------- content */}
      <div className="relative flex-1">
        <div className=" absolute top-[14%] right-0  flex flex-col gap-2"> 
          <Button variant="outline" className={navStyle}>Intro</Button>
          <Button variant="outline" className={navStyle}>Experience</Button>
          <Button variant="outline" className={navStyle}>Skills</Button>

        </div>

        {/*  */}
        <div className=" mt-20">
          <h3
            className={`text-[30px] leading-10 opacity-40  ${mont.variable} font-[family-name:var(--font-mont)] `}
          >
            A little bit{" "}
          </h3>
          <h4
            className={` ${mont.variable} font-[family-name:var(--font-mont)] leading-10  text-[40px] tracking-widest  `}
          >
            about me
          </h4>
        </div>

        {/*  */}
        <div
         style={{
          backgroundColor: "rgba(26, 178, 135, 0.08)",
          borderBottom: "1px solid rgba(255,255,255, .04)",
          boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
        }}
        className="w-[50%] h-[65%] mt-10 rounded-md"></div>
      </div>
    </div>
  );
}

export default About;

const navStyle = "text-[12px] h-8 bg-transparent"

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
