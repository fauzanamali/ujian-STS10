import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {
    addItem: (state, action) => {
      state.items.push({
        id: Date.now(),
        name: action.payload.name,
        quantity: action.payload.quantity,
      });
    },
    deleteItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
  },
});

export const { addItem, deleteItem } = inventorySlice.actions;
export default inventorySlice.reducer;