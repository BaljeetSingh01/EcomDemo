/**
 * Cart Slice – Redux state for the shopping cart
 *
 * createSlice gives you both:
 * - reducer (handles state updates)
 * - actions (addToCart, removeFromCart, etc.)
 */

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export type CartItem = {
  id: string;
  productId: number;
  title: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
  selected: boolean;
};

export type AddToCartPayload = {
  productId: number;
  title: string;
  price: number;
  images: string[];
  size: string;
  color: string;
};

type CartState = {
  items: CartItem[];
};


function getCartItemId(productId: number, size: string, color: string): string {
  return `${productId}-${size}-${color}`;
}


const initialState: CartState = {
  items: [],
};


const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<AddToCartPayload>) {
      const { productId, title, price, images, size, color } = action.payload;
      const cartItemId = getCartItemId(productId, size, color);
      const existingItem = state.items.find((item) => item.id === cartItemId);

      if (existingItem) {
        existingItem.quantity += 1;
        return;
      }

      state.items.push({
        id: cartItemId,
        productId,
        title,
        price,
        image: images?.[0] ?? '',
        size,
        color,
        quantity: 1,
        selected: true,
      });
    },

    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    updateQuantity(state, action: PayloadAction<{ id: string; quantity: number }>) {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (!item) return;
      item.quantity = Math.max(1, Math.floor(action.payload.quantity));
    },

    incrementQuantity(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.quantity += 1;
    },

    decrementQuantity(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
  },
});


export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  incrementQuantity,
  decrementQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;
