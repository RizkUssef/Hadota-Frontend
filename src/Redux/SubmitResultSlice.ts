import { createSlice } from "@reduxjs/toolkit";

const SubmitResultSlice = createSlice({
  name: "submitResult",
  initialState: {
    submitResult: "",
  },
  reducers: {
    setSubmitResult: (state, action) => {
      state.submitResult = action.payload;
    },
  },
});

export const { setSubmitResult } = SubmitResultSlice.actions;
export default SubmitResultSlice.reducer;
