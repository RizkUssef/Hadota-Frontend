import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import defImg from "../../assets/default.png";
import { useDispatch, useSelector } from "react-redux";
import { getCurrentChat, getCurrentConversation, getUserChats } from "../../Redux/UserSlice";
import { RiChatNewFill } from "react-icons/ri";
import { addContactToConversation } from "../../Redux/CurrentConversationSlice";

export default function ContactsList() {
  const { activeTab } = useSelector((state) => state.chat);
  // const {profile} = useSelector((state) => state.profile);

  const disp = useDispatch();
  useEffect(() => {
    disp(getUserChats());
    console.log(disp(getUserChats()));
  }, [disp]);
  const { data } = useSelector((state) => state.user);
  return (
    <div className="w-full">
      <div className="font-msg flex flex-col gap-3 dark:bg-dark-card-bg bg-light-card-bg px-5 py-4 rounded-4xl h-full mb-10 shrink-0 w-[30%] justify-self-center">
        <h1 className="text-2xl font-main text-unread-msg">{activeTab}</h1>
        {data ? (
          <div>
            <input
              className="all_inputs mb-5"
              type="text"
              name="search"
              id=""
              placeholder="Search for Contact"
            />
            <div className="flex flex-col justify-between items-center gap-5 overflow-x-hidden overflow-y-scroll">
              {data?.data?.map((chat) => (
                <Link
                  key={chat.id}
                  to={`/hadota/chats/user/${chat.id}`}
                  onClick={() => {
                    disp(getCurrentChat(chat?.id));
                    disp(addContactToConversation(chat.id));
                  }}
                >
                  <div className="flex justify-between items-center gap-5">
                    {chat.avatarUrl ? (
                      <img
                        className="w-15 h-15 object-cover rounded-full"
                        src={`http://127.0.0.1:8000/storage/${chat.avatarUrl}`}
                        alt="chat user"
                      />
                    ) : (
                      <img
                        className="w-15 h-15 object-cover rounded-full"
                        src={defImg}
                        alt="chat user"
                      />
                    )}
                    <div className="flex ">
                      <div className="text-unread-msg flex flex-col justify-around">
                        <h1 className="capitalize text-xl font-main">
                          {chat.username}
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
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col mb-10 justify-center items-center flex-grow bg-light-chat-page-bg dark:bg-dark-chat-page-bg rounded-4xl h-full">
            <h1 className="font-main text-3xl text-unread-msg ">
              Add Some Contacts
            </h1>
            <div className="text-light-main-icon text-2xl flex flex-col space-y-7 dark:text-dark-main-icon">
              <Link to={"/hadota/new chat"}>
                <RiChatNewFill />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
