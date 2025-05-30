import React from "react";
import chat3 from "../../assets/chat3.png";
import { IoNotificationsOff, IoSend } from "react-icons/io5";
import { BiSolidArchiveIn } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";

export default function ChatContent() {
  return (
    <div className="flex flex-col mb-10 justify-between items-start flex-grow bg-light-chat-page-bg dark:bg-dark-chat-page-bg rounded-4xl h-full">
      <div className="flex justify-between items-center w-full px-5 py-3 bg-light-card-bg dark:bg-dark-card-bg  rounded-tr-4xl rounded-tl-4xl font-main text-unread-msg text-2xl">
        <div className="flex justify-between gap-3 items-center">
          <div className="relative">
            <div className="bg-green-500 w-3 h-3 absolute right-1 rounded-full"></div>
            <img className="w-15 rounded-full" src={chat3} alt="" />
          </div>
          <h1>lorm tnj</h1>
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
      <div className="px-5 self-start flex flex-col justify-start items-start h-full w-full gap-2 p-2 overflow-scroll text-text-msg-light dark:text-text-msg-dark text-l">
        <div className="recive-msg">
          <p className="">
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
        <form
          className="flex justify-between items-center w-full  rounded-tr-4xl rounded-tl-4xl relative"
          action=""
        >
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
        </form>
      </div>
    </div>
  );
}
