import { createSlice } from "@reduxjs/toolkit";
import { tomorrowString } from "../utils/dates";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [], coupon: "" },
  reducers: {
    // payload: a property (optionally with checkIn, months, tenants)
    addToCart: (state, action) => {
      const property = action.payload;

      const exists = state.items.some((item) => item.id === property.id);

      if (exists) {
        return;
      }

      state.items.push({
        id: property.id,
        name: property.name,
        agency: property.agency,
        location: property.location,
        image: property.image,
        price: property.price,
        capacity: property.capacity,
        checkIn: property.checkIn || tomorrowString(),
        months: property.months || 1,
        tenants: property.tenants || 1
      });
    },

    // payload: { id, checkIn?, months?, tenants? }
    updateStay: (state, action) => {
      const { id, ...changes } = action.payload;
      const item = state.items.find((property) => property.id === id);

      if (item) {
        Object.assign(item, changes);
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    applyCoupon: (state, action) => {
      state.coupon = action.payload;
    },

    setCart: (state, action) => action.payload,

    clearCart: (state) => {
      state.items = [];
      state.coupon = "";
    }
  }
});

export const {
  addToCart,
  updateStay,
  removeFromCart,
  applyCoupon,
  setCart,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
