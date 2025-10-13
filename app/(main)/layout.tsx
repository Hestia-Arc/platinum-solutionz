import React, { ReactNode } from "react";
import MainLayout from "./_components/main-layout";

function RootLayout({ children }: { children: ReactNode }) {
  return <MainLayout>{children}</MainLayout>;
}

export default RootLayout;
