import { Outlet } from "react-router-dom";
import ConversationList from "../ConversationList/ConversationList";

export default function ChatContainer() {
  return (
    <>
      <ConversationList />
      <Outlet />
    </>
  );
}
