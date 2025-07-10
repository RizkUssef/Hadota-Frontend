import React, { useEffect } from "react";
import chat1 from "../../assets/chat1.png";
import chat2 from "../../assets/chat2.png";
import { Link, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUserChats } from "../../Redux/UserSlice";

export default function Chats() {
  const {activeTab} = useSelector((state) => state.chat);
  // const {profile} = useSelector((state) => state.profile);

  const disp = useDispatch();
  useEffect(()=>{
    disp(getUserChats());
  },[disp])
  const { data, loading, error } = useSelector((state) => state.user);

  console.log('====================================');
  // console.log(`pro ${profile.userName}`);
  console.log('====================================');
  // const db = data?.data;
  // (data?.data) ? (data.map(chat=>(console.log(chat.user_name)))) : ("");
  // if (data) {
  //   data.data.map(chat => (
  //     console.log(chat.user_name)
  //   ));
  // }
  // console.log(JSON.stringify(data?.data[0]));
  // console.log(loading);
  // console.log(error);
  // console.log('====================================');

  return (
    <>
      <div className="font-msg flex flex-col gap-3 dark:bg-dark-card-bg bg-light-card-bg px-5 py-4 rounded-4xl h-full mb-10">
        <h1 className="text-2xl font-main text-unread-msg">{activeTab}</h1>
        <input
          className="all_inputs"
          type="text"
          name="search"
          id=""
          placeholder="Search for Cahts"
        />
        <div className="flex flex-col justify-between items-center gap-5 overflow-x-hidden overflow-y-scroll">
          {data
            ? data?.data?.map((chat) => (
                <Link key={chat.id} to={"user"}>
                  <div className="flex justify-between items-center gap-5">
                    <img
                      className="w-15 h-15 object-cover rounded-full"
                      src={`http://127.0.0.1:8000/storage/${chat.avatarUrl}`}
                      alt="chat user"
                    />
                    <div className="flex ">
                      <div className="text-unread-msg flex flex-col justify-around">
                        <h1 className="capitalize text-xl font-main">
                          {chat.userName}
                        </h1>
                        <p className="truncate w-48 overflow-hidden whitespace-nowrap">
                          Lorem ipsum dolor sit amet consectetur adipisicing
                          elit. Amet voluptatem error iste ut rerum consequatur
                          sunt quo, iure hic culpa similique sequi doloremque
                          ipsum accusantium? Esse accusantium cumque error
                          dicta.
                        </p>
                      </div>
                      <div className="text-xs dark:text-dark-unread-msg-bg text-light-main-icon space-y-1 flex flex-col justify-around items-end">
                        <p>11.25 PM</p>
                        <p className="dark:bg-dark-unread-msg-bg text-light-bg bg-light-main-icon rounded-full w-fit p-1 dark:text-dark-bg">
                          10
                        </p>
                        <p>unseen</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            : ""}
          <Link to={"user"}>
            <div className="flex justify-between items-center gap-5">
              <img className="w-15 rounded-full" src={chat2} alt="chat user" />
              <div className="flex ">
                <div className="text-read-msg flex flex-col justify-around">
                  <h1 className="capitalize text-xl font-main">lorem ipo</h1>
                  <p className="truncate w-48 overflow-hidden whitespace-nowrap">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Amet voluptatem error iste ut rerum consequatur sunt quo,
                    iure hic culpa similique sequi doloremque ipsum accusantium?
                    Esse accusantium cumque error dicta.
                  </p>
                </div>
                <div className="text-xs text-read-msg space-y-1 flex flex-col justify-around items-end">
                  <p>11.25 PM</p>
                  <p>seen</p>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
      <Outlet />
    </>
  );
}
