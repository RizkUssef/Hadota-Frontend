import React from 'react'
import logo from "../../assets/Logo.svg";

export default function ChatPage() {
  return (
    <div className="flex flex-col mb-10 justify-center items-center flex-grow bg-light-chat-page-bg dark:bg-dark-chat-page-bg rounded-4xl h-full">
      <img src={logo} alt="logo" />
      <h1 className="font-main text-3xl text-unread-msg dark:text-light-bg">
        Choose Chat
      </h1>
    </div>
  );
}
