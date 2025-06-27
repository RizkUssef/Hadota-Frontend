import React from "react";
import Logo from "../Logo/Logo";
import { Outlet } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar";

export default function Layout() {
  return (
    <div className="px-10 bg-light-bg dark:bg-dark-bg h-full ">
      <Logo />
      <div className="h-full pt-25 flex justify-baseline gap-7 items-center ">
        <Sidebar />
        <Outlet />
      </div>
    </div>
  );
}
