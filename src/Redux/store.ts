import { configureStore, Store } from "@reduxjs/toolkit";
import chatReducer from "./ChatSlice";
import themeReducer from "./ThemeSlice";
import tknReducer from "./TknSlice";
import submitResultReducer from "./SubmitResultSlice";
import isExpiredReducer from "./TknSlice";
import UserReducer from "./UserSlice";
// import ProfileReducer from "./ProfileSlice";

const store: Store = configureStore({
  reducer: {
    chat: chatReducer,
    theme: themeReducer,
    tkn: tknReducer,
    submitResult: submitResultReducer,
    isExpired: isExpiredReducer,
    user: UserReducer,
    // profile : ProfileReducer
  },
});

export default store;