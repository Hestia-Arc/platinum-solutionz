import React from "react";

function SvgChain() {
  return (
    <div className="flex items-center gap-3 mt-20 pl-10">
      <Box />
      <Line />
      <Box />
      <Line />
      <Box />
      <Line />
      <Box />
      <Line />
      <Box />
      {/* <Line/>
      <Box />
      <Line/> */}
    </div>
  );
}

export default SvgChain;

const Box = () => {
  return (
    <div
      style={{
        backgroundColor: "rgba(30, 115, 190, 0.01)",
        boxShadow: "0 10px 40px rgba(9, 15, 21, 0.60)",
      }}
      className="h-[80px] w-[100px] rounded-md border border-zinc-500 opacity-25"
    ></div>
  );
};

const Line = () => {
  return <div className="h-[1.8px] w-[60px] rounded-2xl bg-[#f5f5f517]"></div>;
};

//   =================

export function SvgChainVertical() {
  return (
    <div className="flex flex-col items-center gap-3 mt-20 pl-10">
      <Line2 />
      <Box2 />
      <Line2 />
      <Box2 />
      <Line2 />
      <Box2 />
      <Line2 />
      <Box2 />
      <Line2 />
      <Box2 />
      {/* <Line/>
      <Box />
      <Line/> */}
    </div>
  );
}

const Box2 = () => {
  return (
    <div
      style={{
        backgroundColor: "rgba(30, 115, 190, 0.01)",
        boxShadow: "0 10px 40px rgba(9, 15, 21, 0.60)",
      }}
      className="h-[80px] w-[100px] rounded-md border border-zinc-500 opacity-25"
    ></div>
  );
};

const Line2 = () => {
  return <div className="h-[60px] w-[1.8px] rounded-2xl bg-[#f5f5f517]"></div>;
};
