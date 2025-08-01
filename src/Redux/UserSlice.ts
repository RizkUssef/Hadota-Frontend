import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../Api/axiosInstance";

// ? change the name of function to get user contacts
export const getUserChats = createAsyncThunk("user/contacts", async () => {
  const res = await axiosInstance.get("/user contacts");
  return res.data;
});

export const getUserConversations = createAsyncThunk(
  "user/conversations",
  async () => {
    const res = await axiosInstance.get("/user-conversations");
    return res.data;
  }
);

export const getUser = createAsyncThunk("user/profile", async () => {
  const res = await axiosInstance.get("/user");
  return res.data;
});

export const getCurrentChat = createAsyncThunk(
  "user/getCurrentChat",
  async (id) => {
    const res = await axiosInstance.get(`/current chat/${id}`);
    return res.data;
  }
);
export const getCurrentConversation = createAsyncThunk(
  "user/getCurrentConversation",
  async (id) => {
    const res = await axiosInstance.get(`/user-conversations/${id}`);
    return res.data;
  }
);
const UserSlice = createSlice({
  name: "user",
  initialState: {
    profile: null,
    currentChat: null,
    currentConversation: null,
    data: null,
    loading: false,
    error: null,
    conversations: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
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
      })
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
      .addCase(getCurrentChat.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCurrentChat.fulfilled, (state, action) => {
        state.loading = false;
        state.currentChat = action.payload;
      })
      .addCase(getCurrentChat.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(getCurrentConversation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCurrentConversation.fulfilled, (state, action) => {
        state.loading = false;
        state.currentConversation = action.payload;
        // console.log('====================================');
        // console.log(state.currentConversation);
        // console.log('====================================');
      })
      .addCase(getCurrentConversation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(getUserConversations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserConversations.fulfilled, (state, action) => {
        state.loading = false;
        state.conversations = action.payload;
        // console.log('====================================');
        // console.log(state.conversations);
        // console.log('====================================');
      })
      .addCase(getUserConversations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default UserSlice.reducer;
