import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../Api/axiosInstance";

export const getMessages = createAsyncThunk(
  "message/getMessages",
  async (id) => {
    const res = await axiosInstance.get(`/chat messages/${id}`);
    return res.data;
  }
);

const MessagesSlice = createSlice({
  name: "message",
  initialState: {
    messages: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getMessages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMessages.fulfilled, (state, action) => {
        state.loading = false;
        state.messages = action.payload;
      })
      .addCase(getMessages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
  },
});

export default MessagesSlice.reducer;
