import { configureStore, Store } from "@reduxjs/toolkit";
import chatReducer from "./ChatSlice";
import themeReducer from "./ThemeSlice";
import tknReducer from "./TknSlice";
import submitResultReducer from "./SubmitResultSlice";
import isExpiredReducer from "./TknSlice";
import UserReducer from "./UserSlice";
import MessagesReducer from "./MessagesSlice";
import logoutReducer from "./LogoutSlice";
import CurrentConversationReducer from "./CurrentConversationSlice";
import isOnlineReducer from "./isOnlineSlice";

const store: Store = configureStore({
  reducer: {
    chat: chatReducer,
    theme: themeReducer,
    tkn: tknReducer,
    logout: logoutReducer,
    submitResult: submitResultReducer,
    isExpired: isExpiredReducer,
    user: UserReducer,
    isOnline: isOnlineReducer,
    messages: MessagesReducer,
    currentConversation: CurrentConversationReducer,
  },
});

export default store;