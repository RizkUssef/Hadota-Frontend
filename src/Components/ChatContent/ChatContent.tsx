import chat3 from "../../assets/chat3.png";
import { IoNotificationsOff, IoSend } from "react-icons/io5";
import { BiSolidArchiveIn } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "../../Redux/UserSlice";
import { useEffect } from "react";
import * as Yup from "yup";
import { useDynamicForm } from "../../Hooks/useDynamicForm";
import DynamicForm from "../DynamicForm/DynamicForm";
import { ErrorMessage, Field, Form, FormikProvider } from "formik";


export default function ChatContent() {
  // set and use the formik 
    const fields = [
      { name: "msg", type: "text" },
    ];

    const links = [ ];

    const validationSchema = Yup.object({
      msg: Yup.string().required("message is required"),
    });

    const { formik, submitResult } = useDynamicForm({
      fields,
      validationSchema,
      apiEndpoint: "send msg",
    });


  // make hook for it
  const disp = useDispatch();
  useEffect(() => {
    disp(getUser());
  }, [disp]);
  const { currentChat } = useSelector((state) => state.user);
  return (
    <div className="flex flex-col mb-10 justify-between items-start flex-grow bg-light-chat-page-bg dark:bg-dark-chat-page-bg rounded-4xl h-full">
      <div className="flex justify-between items-center w-full px-5 py-3 bg-light-card-bg dark:bg-dark-card-bg  rounded-tr-4xl rounded-tl-4xl font-main text-unread-msg text-2xl">
        <div className="flex justify-between gap-3 items-center">
          <div className="relative">
            {currentChat?.data[0].status == "online" ? (
              <div className="bg-green-500 w-3 h-3 absolute right-1 rounded-full"></div>
            ) : currentChat?.data[0].status == "busy" ? (
              <div className="bg-orange-300 w-3 h-3 absolute right-1 rounded-full"></div>
            ) : (
              ""
            )}
            <img
              className="w-15 h-15 rounded-full object-cover"
              src={`http://127.0.0.1:8000/storage/${currentChat?.data[0].avatarUrl}`}
              alt=""
            />
          </div>
          <h1>{currentChat?.data[0].userName}</h1>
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
      <div className="px-5 self-start flex flex-col justify-start items-start h-full gap-2 p-2 overflow-scroll text-text-msg-light dark:text-text-msg-dark text-l">
        <div className="self-start bg-light-recive-msg dark:bg-dark-recive-msg p-2 rounded-xl min-w-[30%] max-w-[55%]">
          <p className="break-words text-sm leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Non magni
            assumenda veniam, magnam porro deleniti rem a atque doloremque
            officia sint! Provident, rerum tempore labore nihil molestias
            impedit. Iste, numquam.
          </p>
        </div>
        <div className="recive-msg">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui
            eligendi eum neque tempora laudantium fugit eius incidunt quibusdam!
            Maxime veniam rerum sapiente sequi non eligendi eius ipsum eos, rem
            quasi!
          </p>
        </div>
        <div className="recive-msg">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
            doloribus nam aperiam rem ad! Incidunt aspernatur reiciendis odit
            ipsam ratione illo alias modi! Suscipit, perspiciatis maxime
            explicabo nulla cupiditate tempore?
          </p>
        </div>
        <div className="send-msg">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium
            libero facilis deleniti voluptatibus fugiat architecto molestiae
            exercitationem illo nesciunt, dolores animi dignissimos dolore fugit
            laudantium facere aliquid itaque adipisci eius.
          </p>
        </div>
        <div className="send-msg">
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam
            voluptatum nobis deleniti, itaque eius, optio expedita velit vitae
            adipisci perferendis sapiente ut dolorum ducimus? Omnis minus ipsum
            odio sapiente nemo!
          </p>
        </div>
        <div className="send-msg">
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam
            voluptatum nobis deleniti, itaque eius, optio expedita velit vitae
            adipisci perferendis sapiente ut dolorum ducimus? Omnis minus ipsum
            odio sapiente nemo!
          </p>
        </div>
        <div className="send-msg">
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam
            voluptatum nobis deleniti, itaque eius, optio expedita velit vitae
            adipisci perferendis sapiente ut dolorum ducimus? Omnis minus ipsum
            odio sapiente nemo!
          </p>
        </div>
      </div>
      <div className="w-full px-5 py-3 pb-5">
        <FormikProvider value={formik}>
          <Form className="msg-form" onSubmit={formik.handleSubmit}>
            <Field
              className="all_inputs"
              name="msg"
              type="text"
              placeholder="Write your text"
              as="input"
              id="msg"
            />
            <ErrorMessage
              name="msg"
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
        {/* <form className="msg-form" action="">
          <input
            className="all_inputs"
            type="text"
            id="msg"
            placeholder="Write Message"
          />
          <button
            className="absolute right-3 cursor-pointer text-light-main-icon text-xl"
            type="submit"
          >
            <IoSend />
          </button>
        </form> */}
      </div>
    </div>
  );
}
