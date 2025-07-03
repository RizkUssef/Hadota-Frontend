import { configureStore, Store } from "@reduxjs/toolkit";
import chatReducer from "./ChatSlice";
import themeReducer from "./ThemeSlice";
import tknReducer from "./TknSlice";
import submitResultReducer from "./SubmitResultSlice";
import isExpiredReducer from "./TknSlice";



const store: Store = configureStore({
  reducer: {
    chat: chatReducer,
    theme: themeReducer,
    tkn: tknReducer,
    submitResult: submitResultReducer,
    isExpired: isExpiredReducer,
  },
});

export default store;