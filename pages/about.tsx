import { Button } from "@/components/ui/button";
import { Award, User } from "lucide-react";

function About() {
  // const [isOpen, setIsOpen] = useState(1);
  return (
    <div
      className={` h-screen relative z-[999] flex justify-center pt-6 pb-2 pr-[60px] `}
    >
      {/* inner */}
      <div className="w-full h-full flex justify-end gap-10">
        {/* card1 */}
        {/* <div className="  flex flex-col border gap-3">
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
                style={{ backgroundColor: item?.color }}
                className={` p-1 px-2 uppercase text-[11px] rounded-xs`}
              >
                {item.tag}
              </div>
            );
          })}
        </div> */}

        {/* card2 */}
        <div className=" w-[500px] flex flex-col items-center justify-center gap-10 text-[26px] font-light">
          <p>
            As a driven and detail-oriented Frontend Developer, I am dedicated
            to building functional web solutions that deliver on your specific
            needs. I leverage my experience in building intuitive web interfaces
            that drive results.
          </p>

          <p>
            Adept in building modern, responsive and functional UIs using React,
            MUI, tailored to specific user needs, ensuring an accessible and
            seamless experience across all devices.
          </p>
        </div>

        {/* card3 */}
        <div
          style={{
            // backgroundColor: "rgba(30, 115, 190, 0.01)",
            boxShadow: "0 10px 40px rgba(9, 15, 21, 0.60)",
          }}
          className=" h-full w-[300px] bg-[#111111] border border-[#1d1c1c] flex flex-col items-center shadow-2xl py-8 rounded-sm "
        >
          <div className=" border border-stone-800 rounded-full p-1  antialiased">
            <div className="bg-cyan-900 h-[150px] w-[150px] shadow-2xl rounded-full"></div>
          </div>

          <div>
            <h3 className=" uppercase text-[26px]"> Afolabi Esther</h3>
            <div>Front-end Developer</div>
          </div>
        </div>
      </div>

      {/* --------------- right lane */}
      <div className=" absolute top-0 bottom-0 right-0 w-[50px] bg-cyan-950 flex flex-col justify-center ">
        <div className=" flex flex-col gap-2">
          <Button variant="ghost" className={navStyle}>
            <User />
          </Button>
          <Button variant="ghost" className={navStyle}>
            <Award />
          </Button>
          <Button variant="ghost" className={navStyle}>
            <User />
          </Button>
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

const navStyle = "text-[12px] h-8 bg-transparent";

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
