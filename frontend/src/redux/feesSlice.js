import { createSlice } from "@reduxjs/toolkit";

const feesSlice = createSlice({
  name: "fees",
  initialState: {
    feesData: [],
  },

  reducers: {
    setFeesData: (state, action) => {
      state.feesData = action.payload;
    },
  },
});

export const { setFeesData } = feesSlice.actions;
export default feesSlice.reducer;
