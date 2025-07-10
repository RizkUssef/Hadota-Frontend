import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../Api/axiosInstance";

export const getUserChats = createAsyncThunk("user/chats",async ()=>{
  const res = await axiosInstance.get("/userchats");
  return res.data;
})
export const getUser = createAsyncThunk("user/profile",async ()=>{
  const res = await axiosInstance.get("/user");
  return res.data;
})
const UserSlice = createSlice({
  name: "user",
  initialState: {
    profile:null,
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUserChats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserChats.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getUserChats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(getUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

  },
});

// export const { } = UserSlice.actions;
export default UserSlice.reducer;
