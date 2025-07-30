/**
 * 1. create slice file and in it
 *    1. call creteSlice function and give it param object {}
 *    2. in this object we set props
 *        1. name this is the slice name
 *        2. initialstates it's obj the set the states initail values
 *        3. reducers its obj it has functions to set action in states
 *    3. export the slice reducers
 *    4. export theactions
 */

import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    activeTab: "Chats", // e.g., "groups", "blocked", etc.
  },
  reducers: {
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
  },
});

export const { setActiveTab } = chatSlice.actions;
export default chatSlice.reducer;