import { createSlice } from "@reduxjs/toolkit";

// Login user ki ID
const authData = JSON.parse(localStorage.getItem("auth"));
const userId = authData?.user?._id;

// Sabhi users ke carts
const savedCarts = JSON.parse(localStorage.getItem("userCarts")) || {};

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    activeUserId: userId || null,
    items: userId ? savedCarts[userId] || [] : [],
  },

  reducers: {

    // User change hone par uska cart load hoga
    setUserCart: (state, action) => {
      state.activeUserId = action.payload;

      const carts = JSON.parse(localStorage.getItem("userCarts")) || {};

      state.items = action.payload ? carts[action.payload] || [] : [];
    },

    addToCart: (state, action) => {
      if (!state.activeUserId) return;

      const card = action.payload;

      const existingItems = state.items.find(
        (item) => item._id === card._id
      );

      if (!existingItems) {
        state.items.push({ ...card, quantity: 1 });
      }

      saveCart(state);
    },

    clearItem: (state, action) => {
      state.items = state.items.filter(
        (item) => item._id !== action.payload
      );

      saveCart(state);
    },

    clearCart: (state) => {
      state.items = [];

      saveCart(state);
    },

    increaseQuantity: (state, action) => {
      const item = state.items.find(
        (i) => i._id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }

      saveCart(state);
    },

    dicreaseQuantity: (state, action) => {
      const item = state.items.find(
        (i) => i._id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }

      saveCart(state);
    },

  },
});

// Cart localStorage mein save karna
function saveCart(state) {
  if (!state.activeUserId) return;

  const carts = JSON.parse(localStorage.getItem("userCarts")) || {};

  carts[state.activeUserId] = state.items;

  localStorage.setItem("userCarts", JSON.stringify(carts));
}

export const {
  addToCart,
  clearCart,
  clearItem,
  increaseQuantity,
  dicreaseQuantity,
  setUserCart
} = cartSlice.actions;

export default cartSlice.reducer;
