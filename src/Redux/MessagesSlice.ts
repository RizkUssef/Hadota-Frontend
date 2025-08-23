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
    messages: [] as any[],
    loading: false,
    error: null,
  },
  reducers: {
    addMessage: (state, action) => {
      state.messages = [...state.messages, action.payload];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getMessages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMessages.fulfilled, (state, action) => {
        state.loading = false;
        state.messages = action.payload.data ?? [];
      })
      .addCase(getMessages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { addMessage } = MessagesSlice.actions;
export default MessagesSlice.reducer;
