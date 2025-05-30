import { configureStore, Store } from "@reduxjs/toolkit";
import counterReducer from "./CounterSlice";

const store:Store = configureStore({
    reducer: {
        counter: counterReducer,
    },
});

export default store;