import { FaUser } from "react-icons/fa";
import { HiMiniChatBubbleLeftRight, HiMiniUserGroup } from "react-icons/hi2";
import { IoLogOutOutline, IoSettings } from "react-icons/io5";
import { MdBlock } from "react-icons/md";
import { RiChatNewFill } from "react-icons/ri";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="flex justify-between flex-col min-h-full">
      <div className="text-light-main-icon text-2xl flex flex-col space-y-7 dark:text-dark-main-icon">
        <Link to={"/profile"}>
          {/* <i className="fa-solid fa-user"></i> */}
          <FaUser />
        </Link>
        <Link to={"/chats"}>
          {/* <i className="fa-solid fa-comments"></i> */}
          <HiMiniChatBubbleLeftRight />
        </Link>
        <Link to={"/groups"}>
          {/* <i className="fa-solid fa-user-group"></i> */}
          <HiMiniUserGroup />
        </Link>
        <Link to={"/blocked"}>
          <MdBlock />
        </Link>
        <Link to={"/new chat"}>
          <RiChatNewFill />
        </Link>
      </div>
      <div className="text-light-main-icon text-2xl mb-10 flex flex-col space-y-7 dark:text-dark-main-icon">
        <Link to={"/setting"}>
          <IoSettings />
        </Link>
        <Link to={"/logout"}>
          <IoLogOutOutline />
        </Link>
      </div>
    </div>
  );
}
