import { useEffect } from "react";
import { Link } from "react-router-dom";
import defImg from "../../assets/default.png";
import { useDispatch, useSelector } from "react-redux";
import {
  getCurrentConversation,
  getUserConversations,
} from "../../Redux/UserSlice";
import { RiChatNewFill } from "react-icons/ri";
import { setCurrentConversation } from "../../Redux/CurrentConversationSlice";
import { Skeleton } from "../ui/skeleton";
import { isEmptyArray } from "formik";

export default function ConversationList() {
  const { activeTab } = useSelector((state) => state.chat);

  const disp = useDispatch();
  useEffect(() => {
    disp(getUserConversations());
  }, [disp]);

  const { conversations, convLoading,convError } = useSelector((state) => state.user);
  // console.log(`loading ${convLoading}`);
  // console.log(`error ${isEmptyArray(convError)}`);

  return (
    <>
      <div className="font-msg flex flex-col gap-3 dark:bg-dark-card-bg bg-light-card-bg px-5 py-4 rounded-4xl h-full mb-10 shrink-0">
        <h1 className="text-2xl font-main text-unread-msg">{activeTab}</h1>
        {conversations?.data.length != 0 ? (
          <div>
            <input
              className="all_inputs mb-5"
              type="text"
              name="search"
              id=""
              placeholder="Search for Cahts"
            />
            <div className="flex flex-col justify-between items-center w-85 gap-5 overflow-x-hidden overflow-y-scroll">
              {!convLoading && !isEmptyArray(convError) ? (
                conversations?.data?.map((conv) =>
                  conv?.unreadMessageCount !== 0 ? (
                    <Link
                      className="w-full"
                      key={conv?.recipientUser.id}
                      to={`user/${conv?.recipientUser.id}`}
                      onClick={() => {
                        disp(setCurrentConversation(conv));
                        disp(getCurrentConversation(conv?.conversationId));
                      }}
                    >
                      {/* <p>{conv.id}</p> */}
                      <div className="flex justify-between w-full items-center gap-5">
                        {conv.recipientUser.avatarUrl ? (
                          <img
                            className="w-15 h-15 object-cover rounded-full"
                            src={`http://127.0.0.1:8000/storage/${conv?.recipientUser.avatarUrl}`}
                            alt="conv user"
                          />  
                        ) : (
                          <img
                            className="w-15 h-15 object-cover rounded-full"
                            src={defImg}
                            alt="conv user"
                          />
                        )}
                        <div className="flex w-70 justify-between">
                          <div className="text-unread-msg flex flex-col justify-around">
                            <h1 className="capitalize text-xl font-main">
                              {conv?.recipientUser.username}
                            </h1>
                            <p className="truncate w-48 overflow-hidden whitespace-nowrap">
                              {conv?.lastMessage.content}
                            </p>
                          </div>
                          <div className="text-xs dark:text-dark-unread-msg-bg text-light-main-icon space-y-1 flex flex-col justify-around items-end">
                            <p>{conv?.lastMessage.createdAt}</p>
                            <p className="dark:bg-dark-unread-msg-bg text-light-bg bg-light-main-icon rounded-full w-6 h-6 text-center pt-1 dark:text-dark-bg">
                              {conv?.unreadMessageCount}
                            </p>
                            <p>
                              {conv?.unreadMessageCount !== 0
                                ? "unseen"
                                : "seen"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ) : (
                    <Link
                      className="w-full"
                      key={conv?.recipientUser.id}
                      to={`user/${conv?.recipientUser.id}`}
                      onClick={() => {
                        disp(setCurrentConversation(conv));
                        disp(getCurrentConversation(conv?.conversationId));
                      }}
                    >
                      {/* <p>{conv.id}</p> */}
                      <div className="flex justify-between w-full items-center gap-5">
                        {conv.recipientUser.avatarUrl ? (
                          <img
                            className="w-15 h-15 object-cover rounded-full"
                            src={`http://127.0.0.1:8000/storage/${conv?.recipientUser.avatarUrl}`}
                            alt="conv user"
                          />
                        ) : (
                          <img
                            className="w-15 h-15 object-cover rounded-full"
                            src={defImg}
                            alt="conv user"
                          />
                        )}
                        <div className="flex w-70 justify-between">
                          <div className="text-read-msg flex flex-col justify-around">
                            <h1 className="capitalize text-xl font-main">
                              {conv?.recipientUser.username}
                            </h1>
                            <p className="truncate w-48 overflow-hidden whitespace-nowrap">
                              {conv?.lastMessage.content}
                            </p>
                          </div>
                          <div className="text-xs dark:text-dark-unread-msg-bg text-read-msg space-y-1 flex flex-col justify-around  items-end">
                            {/* <p>{conv?.lastMessage.createdAt}</p>
                          <p className="dark:bg-dark-unread-msg-bg text-light-bg bg-light-main-icon rounded-full w-6 h-6 text-center pt-1 dark:text-dark-bg">
                            {conv?.unreadMessageCount}
                          </p> */}
                            <p>
                              {conv?.unreadMessageCount !== 0 ? (
                                <p>unseen</p>
                              ) : (
                                <p>seen</p>
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  )
                )
              ) : (
                <div className="flex items-center space-x-4 ">
                  <Skeleton className="h-12 w-12  rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                  </div>
                </div>
              )}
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
    </>
  );
}
