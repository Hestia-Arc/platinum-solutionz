import React from "react";

function page() {
  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-4 md:gap-12 md:pl-10 md:pr-16">
      <div className="flex-1 flex flex-col justify-between">
        <div className="pr-10">
          <h3 className=" font-marcellus tracking-tighter uppercase text-[28px] md:text-[48px] mb-5">
            Meet Me...
          </h3>
          <div className="pl-2">
            <p className="cbase-text mb-4">
              As a driven and detail-oriented software developer, adept in
              building modern, responsive UI and functional web solutions that
              deliver on your specific needs.
            </p>
            <p className="cbase-text">
              I leverage my experience in building intuitive web interfaces that
              drive results.
            </p>
          </div>
        </div>
        <div className="h-[22%] ">
          <div className="flex items-center gap-2 h-full rounded-md w-[180px] bg-primary/50 p-3">
            <h3 className="text-[52px] font-oswald text-center">3+</h3>
            <p className=" uppercase font-oswald text-[14px] tracking-wider">
              Years Of <br />
              Experience
            </p>
          </div>
        </div>
      </div>
      <div className="w-[40%] rounded-md bg-[#242524]/60"></div>
    </div>
  );
}

export default page;
