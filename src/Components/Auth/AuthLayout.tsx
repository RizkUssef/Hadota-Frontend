import { Outlet } from "react-router-dom";
import Logo from "../Logo/Logo";

export default function AuthLayout() {
  return (
    <div className="px-10 bg-light-bg dark:bg-dark-bg h-full ">
      <Logo />
      <div className="h-full flex justify-baseline gap-7 items-center ">
        <Outlet/>
      </div>
    </div>
  );
}