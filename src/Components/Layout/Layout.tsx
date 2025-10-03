import Logo from "../Logo/Logo";
import { Outlet } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar";
import CheckOnline from "../CheckOnline/CheckOnline";

export default function Layout() {

  return (
    <div className="px-5 bg-light-bg dark:bg-dark-bg h-full ">
      <Logo />
      <CheckOnline/>
      <div className="h-full pt-25 flex justify-baseline gap-7 items-center ">
        <Sidebar />
        <Outlet />
      </div>
    </div>
  );
}
