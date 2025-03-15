import React from "react";

function BoxFades() {
  return (
    <div className="h-screen w-[300px] flex flex-col opacity-50">
      {/* 1 */}
      <div className="flex">
        <Box sx="bg-cyan-600 opacity-50" />
        <Box sx="bg-cyan-600 opacity-30" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
      </div>

      {/* 2 */}
      <div className="flex">
        <Box sx="bg-cyan-600 opacity-30" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
      </div>
      {/* 3 */}
      <div className="flex">
        <Box sx="bg-cyan-600 opacity-5" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
      </div>
      {/* 4 */}
      <div className="flex">
        <Box sx="bg-cyan-600 opacity-40" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
      </div>
      {/* 5 */}
      <div className="flex">
        <Box sx="bg-cyan-600 opacity-60" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
      </div>
      {/* 6 */}
      <div className="flex">
        <Box sx="bg-cyan-600 opacity-10" />
        <Box sx="bg-cyan-600 opacity-30" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
      </div>
      {/* 7 */}
      <div className="flex">
        <Box sx="bg-cyan-600 opacity-40" />
        <Box sx="bg-cyan-600 opacity-[12%]" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
      </div>
      {/* 8 */}
      <div className="flex">
        <Box sx="bg-cyan-600 opacity-60" />
        <Box sx="bg-cyan-600 opacity-10" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
        <Box sx="bg-cyan-600 opacity-[2%]" />
      </div>
      {/* 9 */}
      <div className="flex">
        <Box sx="bg-cyan-600 opacity-70" />
        <Box sx="bg-cyan-600 opacity-40" />
        <Box sx="bg-cyan-600 opacity-10" />
        <Box sx="bg-cyan-600 opacity-[8%]" />
      </div>
    </div>
  );
}

export default BoxFades;

const Box = ({ sx }: { sx: string }) => {
  return (
    <div className={`h-[72px] w-[80px] bg-cyan-600 opacity-20 ${sx} `}></div>
  );
};
