import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../Api/axiosInstance";

export const getUserChats = createAsyncThunk("user/contacts",async ()=>{
  const res = await axiosInstance.get("/user contacts");
  return res.data;
})

export const getUser = createAsyncThunk("user/profile",async ()=>{
  const res = await axiosInstance.get("/user");
  return res.data;
})

export const getCurrentChat = createAsyncThunk("user/getCurrentChat", async (id) => {
  const res = await axiosInstance.get(`/current chat/${id}`);
  return res.data;
});
const UserSlice = createSlice({
  name: "user",
  initialState: {
    profile:null,
    currentChat:null,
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
                console.log("====================================");
                console.log(action.payload);
                console.log("====================================");
      })
      .addCase(getUserChats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(getCurrentChat.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCurrentChat.fulfilled, (state, action) => {
        state.loading = false;
        state.currentChat = action.payload;
        console.log('====================================');
        console.log(action.payload);
        console.log('====================================');
      })
      .addCase(getCurrentChat.rejected, (state, action) => {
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
