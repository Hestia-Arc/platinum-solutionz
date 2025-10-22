"use client";

import { resourceData } from "@/resources/data";
import { primaryColor } from "@/resources/utils";
import { Link as Linkup } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

function Resources() {
  const [currentTag, setCurrentTag] = useState<string>("All");
  const [resourceDataFiltered, setResourceDataFiltered] =
    useState<IResourceProps[]>(resourceData);

  const handleFilter = (v: React.SetStateAction<string>) => {
    setCurrentTag(v);
    if (v === "All") {
      setResourceDataFiltered(resourceData);
      return;
    }

    setResourceDataFiltered(resourceData.filter((item) => item.tag === v));
  };

  return (
    <div className="flex h-full w-full md:px-12 z-[9999999] overflow-y-scroll">
      <div className="flex lg:flex-row flex-col gap-2 w-full  ">
        {" "}
        {/* list */}
        <div className="lg:w-[160px] lg:min-h-[520px] p-2 flex lg:flex-col gap-4 lg:pr-8  lg:border-r-[1px] border-stone-600  text-[18px] mb-3 lg:mb-0">
          {list.map((item, i) => {
            return (
              <button
                key={i}
                style={{
                  color: currentTag === item.tag ? primaryColor : "",
                  borderBottom:
                    currentTag === item.tag ? `1px solid ${primaryColor}` : "",
                }}
                className="text-left capitalize "
                onClick={() => handleFilter(item.tag)}
              >
                {item.tag}
              </button>
            );
          })}
        </div>
        {/* cards */}
        <div className="flex-1 overflow-y-scroll">
          {resourceDataFiltered?.length > 0 ? (
            <div className=" grid grid-cols-2 lg:grid-cols-3  gap-y-4 gap-x-4 lg:pl-8 overflow-y-scroll">
              {resourceDataFiltered?.map((item, i) => {
                return (
                  <div key={i}>
                    <Card item={item} />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className=" italic h-[300px] lg:h-full w-full flex justify-center items-center rounded-xs bg-[#25252595]">
              No item found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Resources;

const list = [
  { tag: "All" },
  { tag: "articles" },
  { tag: "books" },
  { tag: "videos" },
];

export interface IResourceProps {
  id: number;
  title: string;
  link: string;
  img: string;
  tag: string;
}
const Card = ({ item }: { item: IResourceProps }) => {
  return (
    <div
      // style={{
      //   // background: "rgba(9, 15, 21, 1)",
      //   backgroundImage: `url(${item?.img})`,
      //   backgroundRepeat: "no-repeat",
      //   backgroundSize: "cover",
      //   backgroundPosition: "top right",
      // }}
      className="h-[250px] bg-gray-600 rounded-xs relative"
    >
      <Image
        src={item?.img}
        alt={item?.title}
        fill={true}
        style={{ objectFit: "cover" }}
        className=""
      />
      <div className="h-[80px] lg:h-[50px] bg-[#997e24] absolute bottom-0 right-0 left-0 flex gap-1 ">
        <div className="w-[50px] bg-gray-900 flex items-center justify-center ">
          {item?.id < 10 ? `0${item.id}` : item.id}
        </div>
        <Link
          href={item.link}
          className="flex-1 flex gap-3 items-center px-2 bg-gray-900 hover:bg-gray-800 "
        >
          <h5>
            {item.title.length > 45
              ? item.title.slice(0, 30) + "..."
              : item.title}
          </h5>
          <Linkup className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
};
