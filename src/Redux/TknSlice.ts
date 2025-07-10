import { createSlice } from "@reduxjs/toolkit";

const TknSlice = createSlice({
  name: "tkn",
  initialState: {
    tkn: localStorage.getItem("tkn") || "",
    isExpired: false,
  },
  reducers: {
    setTkn: (state, action) => {
      state.tkn = action.payload;
    },
    setIsExpired: (state, action) => {
      state.isExpired = action.payload;
    },
  },
});

export const { setTkn , setIsExpired } = TknSlice.actions;
export default TknSlice.reducer;
