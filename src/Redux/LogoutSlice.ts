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

export const logout = createAsyncThunk("logout", async () => {
  const res = await axiosInstance.post(`logout`);
  localStorage.removeItem("tkn");
  
  return res.data;
});

const LogoutSlice = createSlice({
  name: "Logout",
  initialState: {
    // currentConversation: null, // e.g., "groups", "blocked", etc.
    data: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(logout.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logout.fulfilled, (state, action) => {
        state.loading = false;
        console.log("removing token...");
        state.data = action.payload;
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

// export const {  } = LogoutSlice.actions;
export default LogoutSlice.reducer;
