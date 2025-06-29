import { configureStore, Store } from "@reduxjs/toolkit";
import chatReducer from "./ChatSlice";
import themeReducer from "./ThemeSlice";
// import counterReducer from "./CounterSlice";



const store: Store = configureStore({
  reducer: {
    // counter: counterReducer,
    chat: chatReducer,
    theme: themeReducer,
  },
});

export default store;