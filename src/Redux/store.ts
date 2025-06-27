import { configureStore, Store } from "@reduxjs/toolkit";
import chatReducer from "./ChatSlice";
// import counterReducer from "./CounterSlice";



const store: Store = configureStore({
  reducer: {
    // counter: counterReducer,
    chat: chatReducer,
  },
});

export default store;