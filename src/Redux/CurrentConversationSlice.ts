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

const CurrentConversationSlice = createSlice({
  name: "CurrentConversation",
  initialState: {
    currentConversation: null, // e.g., "groups", "blocked", etc.
  },
  reducers: {
    setCurrentConversation: (state, action) => {
      state.currentConversation = action.payload;
    },
  },
});

export const { setCurrentConversation } = CurrentConversationSlice.actions;
export default CurrentConversationSlice.reducer;