import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "../../Redux/UserSlice";
// import { RiFileEditLine } from "react-icons/ri";
import { FiEdit } from "react-icons/fi";
import { IoCamera } from "react-icons/io5";
import defImg from "../../assets/default.png";
import { Link } from "react-router-dom";

export default function Profile() {
  const disp = useDispatch();
  useEffect(() => {
    disp(getUser());
  }, [disp]);
  const { profile } = useSelector((state) => state.user);
  return (
    <>
      <div className="w-full flex flex-col min-h-full items-start justify-start gap-16 ">
        <div className="w-3/4 mx-auto dark:text-dark-main-icon text-dark-bg text-4xl font-bold font-main flex justify-between">
          <h1 className="">Profile</h1>
        </div>
        {/* * card contant */}
        <div className="w-[40%] dark:bg-dark-card-bg bg-light-card-bg rounded-2xl p-10 place-self-center flex flex-col gap-5">
          {profile?.data[0].avatarUrl ? (
            <img
              className="w-24 h-24 place-self-center rounded-full object-cover"
              src={`http://127.0.0.1:8000/storage/${profile?.data[0].avatarUrl}`}
              alt="profile image"
            />
          ) : (
            <img
              className="w-15 h-15 object-cover rounded-full"
              src={defImg}
              alt="chat user"
            />
          )}
          <div className="font-main text-xl capitalize text-dark-bg flex flex-col gap-5">
            <div className="flex">
              <h1 className="w-[25%]">user name</h1>
              <p className="text-msg-text opacity-70">
                {profile?.data[0].userName}
              </p>
            </div>
            <div className="flex">
              <h1 className="w-[25%]">email</h1>
              <p className="text-msg-text opacity-70">
                {profile?.data[0].email}
              </p>
            </div>

            <div className="font-main text-2xl text-submit-bg dark:text-dark-main-icon capitalize self-end cursor-pointer">
              <Link to={"/hadota/edit profile"}>
                <FiEdit />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
