import { BiSolidArchiveIn } from "react-icons/bi";
import { FaUser } from "react-icons/fa";
import { HiMiniChatBubbleLeftRight, HiMiniUserGroup } from "react-icons/hi2";
import { IoLogOutOutline, IoSettings } from "react-icons/io5";
import { MdBlock, MdContacts } from "react-icons/md";
import { RiChatNewFill } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { setActiveTab } from "../../Redux/ChatSlice";
// import { fetchUsers } from "../../Redux/Thunks/userThunks";



export default function Sidebar() {
  const disp = useDispatch();
  return (
    <div className="flex justify-between flex-col min-h-full">
      <div className="text-light-main-icon text-2xl flex flex-col space-y-7 dark:text-dark-main-icon">
        <Link to={"profile"}>
          <FaUser />
        </Link>
        <Link
          to={"/hadota/chats"}
          onClick={() => {
            disp(setActiveTab("Chats"));
          }}
        >
          {/* <i className="fa-solid fa-comments"></i> */}
          <HiMiniChatBubbleLeftRight />
        </Link>
        <Link
          to={"/hadota/chats/groups"}
          onClick={() => {
            disp(setActiveTab("Groups"));
          }}
        >
          {/* <i className="fa-solid fa-user-group"></i> */}
          <HiMiniUserGroup />
        </Link>
        <Link
          to={"/hadota/chats/blocked"}
          onClick={() => {
            disp(setActiveTab("Blocked"));
          }}
        >
          <MdBlock />
        </Link>
        <Link to={"/hadota/new chat"}>
          <RiChatNewFill />
        </Link>
        <Link to={"/hadota/contacts"}>
          <MdContacts />
        </Link>
        <Link
          to={"/hadota/chats/archive"}
          onClick={() => {
            disp(setActiveTab("Archived"));
          }}
        >
          <BiSolidArchiveIn />
        </Link>
      </div>
      <div className="text-light-main-icon text-2xl mb-10 flex flex-col space-y-7 dark:text-dark-main-icon">
        <Link to={"/hadota/settings"}>
          <IoSettings />
        </Link>
        <Link to={"/logout"}>
          <IoLogOutOutline />
        </Link>
      </div>
    </div>
  );
}
