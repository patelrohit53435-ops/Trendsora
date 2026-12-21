
import { createSlice } from "@reduxjs/toolkit";

// Login user ki ID
const authData = JSON.parse(localStorage.getItem("auth"));
const userId = authData?.user?._id;

// Wishlist ka separate LocalStorage
const savedWishlists =
  JSON.parse(localStorage.getItem("userWishlists")) || {};

const wishlistSlice = createSlice({
  name: "wishlist",

  initialState: {
    activeUserId: userId || null,
    items: userId ? savedWishlists[userId] || [] : [],
  },

  reducers: {
    // User change hone par wishlist load hogi
    setUserWishlist: (state, action) => {
      state.activeUserId = action.payload;

      const wishlists =
        JSON.parse(localStorage.getItem("userWishlists")) || {};

      state.items = action.payload
        ? wishlists[action.payload] || []
        : [];
    },

    // Wishlist mein product add
    addToWishlist: (state, action) => {
      if (!state.activeUserId) return;

      const card = action.payload;

      const existingItems = state.items.find(
        (item) => item._id === card._id
      );

      if (!existingItems) {
        state.items.push({ ...card, quantity: 1 });
      }

      saveWishlist(state);
    },

    // Wishlist se product remove
    wishlistItem: (state, action) => {
      state.items = state.items.filter(
        (item) => item._id !== action.payload
      );

      saveWishlist(state);
    },

    // Complete wishlist clear
    clearWishlist: (state) => {
      state.items = [];
      saveWishlist(state);
    },
  },
});

// Wishlist LocalStorage mein save
function saveWishlist(state) {
  if (!state.activeUserId) return;

  const wishlists =
    JSON.parse(localStorage.getItem("userWishlists")) || {};

  wishlists[state.activeUserId] = state.items;

  localStorage.setItem(
    "userWishlists",
    JSON.stringify(wishlists)
  );
}

export const {
  setUserWishlist,
  addToWishlist,
  wishlistItem,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
