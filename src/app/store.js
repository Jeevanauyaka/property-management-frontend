import { configureStore } from "@reduxjs/toolkit";
import api from "../services/api";
import favoritesReducer, { setFavorites } from "../features/favoritesSlice";
import cartReducer, { setCart } from "../features/cartSlice";

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    cart: cartReducer
  }
});

// Load cart and favorites from db.json, then save every change back
export async function loadSaved() {
  const { data } = await api.get("/saved");
  store.dispatch(setFavorites(data.favorites || []));
  store.dispatch(setCart(data.cart || { items: [], coupon: "" }));

  let last = store.getState();
  let queue = Promise.resolve();

  store.subscribe(() => {
    const state = store.getState();
    if (state === last) return;
    last = state;

    // one request at a time, so an older save never overwrites a newer one
    queue = queue
      .then(() => api.put("/saved", {
        favorites: state.favorites.items,
        cart: state.cart
      }))
      .catch(() => console.error("Could not save to db.json"));
  });
}
