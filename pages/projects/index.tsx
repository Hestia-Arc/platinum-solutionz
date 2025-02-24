import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
// import {
//   Sheet,
//   SheetClose,
//   SheetContent,
//   SheetDescription,
//   SheetFooter,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from "@/components/ui/sheet";
import React, { useState } from "react";

function Projects() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className=" h-screen p-4 lg:pt-16 lg:pb-1 lg:px-10">
      {/* large screens */}
      <div className=" h-[100%] w-full hidden lg:flex items-start gap-14">
        <div className="w-[220px]">
          <div>
            <h5 className=" leading-7 text-title mb-5">Projects</h5>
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
            >
              Enterprise
            </div>
            <Separator />
            <div className={style}>Wordpress</div>
            <Separator />
            <div className={style}>Landing Pages</div>
          </div>

          {/* prev/next */}
          <div></div>
        </div>

        {/* right */}
        <div className="flex-1 h-full  ">
          {!isOpen && (
            <div className="flex-1 h-full flex flex-wrap justify-between ">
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
                      onClick={() => setIsOpen(true)}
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
          )}

          {/* item details */}
          {isOpen && (
            <div className="w-full h-full ">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink
                    // href="/"
                    >
                      Projects
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink>Enterprise</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink>CRM</BreadcrumbLink>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          )}
        </div>
      </div>

      {/* mobile */}
      <div className=" h-[100%] w-full flex flex-col items-start gap-3">
        <h5 className=" leading-7 text-title ">Projects</h5>

        {/* btns */}
        <div className="flex  gap-1 ">
          <div
            style={{
              backgroundColor: "rgba(130, 36, 227, 0.04)",
              borderBottom: "1px solid rgba(255,255,255, .04)",
              boxShadow: "0 0 30px rgba(9, 15, 21, .7)",
            }}
            className={style}
          >
            Enterprise
          </div>
          <Separator orientation="vertical" />
          <div className={style}>Wordpress</div>
          <Separator orientation="vertical" />
          <div className={style}>Landing Pages</div>
        </div>

        {/* prev/next */}
        <div></div>

        {/* right */}
        <div className="flex-1 h-full  ">
          {/* <ScrollArea  className="h-[300px] w-[350px]"> */}
          <div className="flex-1 h-full flex flex-wrap justify-between ">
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
                    // onClick={() => setIsOpen(true)}
                    style={{
                      backgroundColor: "rgba(96, 71, 10, 0.05)",
                      borderBottom: "1px solid rgba(255,255,255, .04)",
                      boxShadow: "0 0 10px rgba(9, 15, 21, .7)",
                    }}
                    className="h-10 flex items-center px-2"
                  >
                    {item}
                    {/* <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline"> 
                      {item}
                      </Button>
                    </SheetTrigger>
                    <SheetContent>
                      <SheetHeader>
                        <SheetTitle>Edit profile</SheetTitle>
                        <SheetDescription>
                          Make changes to your profile here. Click save when
                          you're done.
                        </SheetDescription>
                      </SheetHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="name" className="text-right">
                            Name
                          </Label>
                          <Input
                            id="name"
                            value="Pedro Duarte"
                            className="col-span-3"
                          />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="username" className="text-right">
                            Username
                          </Label>
                          <Input
                            id="username"
                            value="@peduarte"
                            className="col-span-3"
                          />
                        </div>
                      </div>
                      <SheetFooter>
                        <SheetClose asChild>
                          <Button type="submit">Save changes</Button>
                        </SheetClose>
                      </SheetFooter>
                    </SheetContent>
                  </Sheet> */}
                  </div>
                </div>
              );
            })}
          </div>

          {/* <ScrollBar orientation="vertical"/> */}
          {/* </ScrollArea> */}

          {/* item details */}
          {/* {isOpen && (
            <div className="w-full h-full border">
              <div>breadcrumb</div>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
}

export default Projects;

export const style = "h-8 lg:h-10 flex items-center px-3  ";
