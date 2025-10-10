import {  createSlice } from "@reduxjs/toolkit";

const isOnlineSlice = createSlice({
  name: "online",
  initialState: {
    isOnline: navigator.onLine,
  },
  reducers: {
    setIsOnline: (state, action) => {
      state.isOnline = action.payload;
    },
  },
});

export const { setIsOnline } = isOnlineSlice.actions;
export default isOnlineSlice.reducer;
