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

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../Api/axiosInstance";

export const addContactToConversation = createAsyncThunk(
  "conversation/addContactToConversation",
  async (contact_id) => {
    const res = await axiosInstance.get(`add conversation/${contact_id}`);
    return res.data;
  }
);

const CurrentConversationSlice = createSlice({
  name: "CurrentConversation",
  initialState: {
    currentConversation: null, // e.g., "groups", "blocked", etc.
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    setCurrentConversation: (state, action) => {
      state.currentConversation = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addContactToConversation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addContactToConversation.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(addContactToConversation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setCurrentConversation } = CurrentConversationSlice.actions;
export default CurrentConversationSlice.reducer;