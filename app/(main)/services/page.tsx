import React from "react";

function page() {
  return (
    <div className="w-full h-full pl-16 pr-12 grid grid-cols-3 gap-5">
      {/* l */}
      <div className="flex flex-col gap-5">
        <div className="flex-1 bg-primary/60 rounded-lg"></div>
        <div className="h-[30%] bg-[#242524] rounded-lg"></div>
      </div>
      {/* m */}
      <div className="bg-primary/60 rounded-lg"></div>
      {/* r */}
      <div className="flex flex-col gap-5">
        <div className="h-[30%] bg-[#242524] rounded-lg"></div>
        <div className="flex-1 bg-primary/60 rounded-lg"></div>
      </div>{" "}
    </div>
  );
}

export default page;
