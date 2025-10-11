import defImg from "../../assets/default.png";
import { IoNotificationsOff, IoSend } from "react-icons/io5";
import { BiSolidArchiveIn } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { useDynamicForm } from "../../Hooks/useDynamicForm";
import { ErrorMessage, Field, Form, FormikProvider } from "formik";
import { addMessage, getMessages } from "../../Redux/MessagesSlice";
import { useEffect, useState } from "react";
import DefaltChatWindow from "../DefaltChatWindow/DefaltChatWindow";
import echo from "../../echo";
import { Skeleton } from "../ui/skeleton";
import MsgStatus from "../Shared/MsgStatus";
import { groupMessagesByDate } from "@/utils/GroupMessagesByDate";
import RecipientUserStatus from "../Shared/RecipientUserStatus";

export default function ChatWindow() {
  const { currentConversation } = useSelector(
    (state) => state.currentConversation
  );
  const [recipientUserStatus, setRecipientUserStatus] = useState(currentConversation?.recipientUser?.status);
  const { messages } = useSelector((state) => state?.messages);
  const disp = useDispatch();
  const convId = currentConversation?.conversationId;
  useEffect(() => {
    setRecipientUserStatus(currentConversation?.recipientUser?.status);
    disp(getMessages(convId));
    const channel = echo.channel("chat");
    channel.listen("MessageSent", (event) => {
      disp(addMessage(event.message));
      disp(getMessages(convId));
    });
    return () => {
      echo.leaveChannel("chat");
    };
  }, [convId, currentConversation]);

  const groupedMessages = groupMessagesByDate(messages ?? []);

  const fields = [
    {
      name: "content",
      type: "text",
      defaultValue: "",
    },
    {
      name: "senderId",
      type: "hidden",
      defaultValue: currentConversation?.senderId ?? "",
    },
    {
      name: "conversationId",
      type: "hidden",
      defaultValue: currentConversation?.conversationId ?? "",
    },
  ];

  const links = [];

  const validationSchema = Yup.object({
    content: Yup.string().required("message is required"),
    senderId: Yup.string().required("sender is required"),
    conversationId: Yup.string().required("conv is req"),
  });

  const { formik, submitResult } = useDynamicForm({
    fields,
    validationSchema,
    apiEndpoint: "send msg",
  });

  return (
    <>
      {currentConversation ? (
        <div className="flex flex-col mb-10 justify-between items-start flex-grow bg-light-chat-page-bg dark:bg-dark-chat-page-bg rounded-4xl h-full">
          <div className="flex justify-between items-center w-full px-5 py-3 bg-light-card-bg dark:bg-dark-card-bg  rounded-tr-4xl rounded-tl-4xl font-main text-unread-msg text-2xl">
            <div className="flex justify-between gap-3 items-center">
              <div className="relative">
                {recipientUserStatus == "online" ? (
                  <div className="bg-green-500 w-3 h-3 absolute right-1 rounded-full"></div>
                ) : recipientUserStatus == "busy" ? (
                  <div className="bg-orange-300 w-3 h-3 absolute right-1 rounded-full"></div>
                ) : recipientUserStatus == "offline" ? (
                  <div className="bg-red-900 w-3 h-3 absolute right-1 rounded-full"></div>
                ):""}
                {currentConversation?.recipientUser.avatarUrl ? (
                  <img
                    className="w-15 h-15 object-cover rounded-full"
                    src={`http://127.0.0.1:8000/storage/${currentConversation?.recipientUser.avatarUrl}`}
                    alt="conv user"
                  />
                ) : (
                  <img
                    className="w-15 h-15 object-cover rounded-full"
                    src={defImg}
                    alt="conv user"
                  />
                )}
              </div>
              <h1 className="capitalize">
                {currentConversation?.recipientUser?.username}
              </h1>
            </div>
            <div className="flex justify-between items-center space-x-7 text-light-main-icon dark:text-dark-main-icon">
              <Link to={"/"}>
                <IoNotificationsOff />
              </Link>
              <Link to={"/"}>
                <BiSolidArchiveIn />
              </Link>
              <Link to={"/"}>
                <MdDelete />
              </Link>
            </div>
          </div>
          <div className="px-5 self-start w-full flex flex-col justify-start items-start h-full gap-2 p-2 overflow-scroll text-text-msg-light dark:text-text-msg-dark text-l">
            {groupedMessages.map((messages) => (
              <>
                <p className="text-center text-sm px-2 py-1 rounded-lg self-center bg-light-card-bg dark:bg-dark-card-bg">
                  {messages.date}
                </p>
                {messages ? (
                  messages.messages?.map((message) => {
                    return message?.senderId ===
                      currentConversation?.senderId ? (
                      <div
                        key={message.id}
                        className="send-msg flex flex-col gap-1 justify-between"
                      >
                        <p>{message?.content}</p>
                        <span className="text-[10px] align-bottom self-end">
                          <MsgStatus
                            status={message?.messageStatus[0]?.status}
                          />
                          {message?.createdAt.time}
                        </span>
                      </div>
                    ) : (
                      <div
                        key={message.id}
                        className="recive-msg flex flex-col gap-1 justify-between"
                      >
                        <p>{message?.content}</p>
                        <span className="text-[10px] self-end align-bottom">
                          <MsgStatus
                            status={message?.messageStatus[0]?.status}
                          />
                          {message?.createdAt.time}
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <>
                    <div className="send-msg">
                      <Skeleton className="h-4 w-[200px] bg-amber-300" />
                    </div>
                    <div className="recive-msg">
                      <Skeleton className="h-4 w-[200px]" />
                    </div>
                  </>
                )}
              </>
            ))}
          </div>
          <div className="w-full px-5 py-3 pb-5">
            <FormikProvider value={formik}>
              <Form className="msg-form" onSubmit={formik.handleSubmit}>
                <Field
                  className="all_inputs"
                  name="content"
                  type="text"
                  placeholder="Write your text"
                  as="input"
                  id="content"
                />
                <ErrorMessage
                  name="content"
                  component="div"
                  className="error_msg"
                />
                <Field type="hidden" name="senderId" />
                <ErrorMessage
                  name="senderId"
                  component="div"
                  className="error_msg"
                />
                <Field type="hidden" name="conversationId" />
                <ErrorMessage
                  name="conversationId"
                  component="div"
                  className="error_msg"
                />
                <button
                  className="absolute right-3 cursor-pointer text-light-main-icon text-xl"
                  type="submit"
                >
                  <IoSend />
                </button>
              </Form>
            </FormikProvider>
          </div>
        </div>
      ) : (
        <DefaltChatWindow />
      )}
    </>
  );
}
