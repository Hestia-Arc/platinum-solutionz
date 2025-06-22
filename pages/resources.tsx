import { resourceData } from "@/resources/data";
import { primaryColor } from "@/resources/utils";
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
    <div className="flex pt-16 pb-3 px-12 z-[9999999] overflow-y-scroll">
      <div className="flex w-full  ">
        {" "}
        {/* list */}
        <div className="w-[160px] min-h-[520px] p-2 flex flex-col gap-4 pr-8  border-r-[1px] border-stone-600  text-[18px]">
          {list.map((item, i) => {
            return (
              <button
                key={i}
                style={{
                  color: currentTag === item.tag ? primaryColor : "",
                }}
                className="text-left capitalize"
                onClick={() => handleFilter(item.tag)}
              >
                {item.tag}
              </button>
            );
          })}
        </div>
        {/* cards */}
        <div className="flex-1 grid grid-cols-3  gap-y-4 gap-x-4 pl-8 overflow-y-scroll">
          {resourceDataFiltered?.map((item, i) => {
            return (
              <div key={i}>
                <Card item={item} />
              </div>
            );
          })}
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
      style={{
        // background: "rgba(9, 15, 21, 1)",
        backgroundImage: `url(${item?.img})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "top right",
      }}
      className="h-[250px] bg-gray-600 rounded-xs relative"
    >
      <div className="h-[50px] bg-[#997e24] absolute bottom-0 right-0 left-0 flex gap-1 ">
        <div className="w-[50px] bg-gray-900 flex items-center justify-center ">
          {item?.id < 10 ? `0${item.id}` : item.id}
        </div>
        <div className="flex-1 flex items-center px-2 bg-gray-900">
          {item.title}
        </div>
      </div>
    </div>
  );
};
