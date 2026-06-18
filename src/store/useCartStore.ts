import { create } from 'zustand';
import type { Dish, CartItem, SortOrder } from '@/types';
import { dishes } from '@/data/dishes';

interface CartState {
  dishes: Dish[];
  cart: CartItem[];
  selectedCategory: string;
  sortOrder: SortOrder;
  addToCart: (dish: Dish) => void;
  removeFromCart: (dishId: string) => void;
  incrementQuantity: (dishId: string) => void;
  decrementQuantity: (dishId: string) => void;
  clearCart: () => void;
  setCategory: (category: string) => void;
  setSortOrder: (order: SortOrder) => void;
  getFilteredDishes: () => Dish[];
  getTotalPrice: () => number;
  getTotalCalories: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  dishes,
  cart: [],
  selectedCategory: 'all',
  sortOrder: 'default',

  addToCart: (dish) =>
    set((state) => {
      const existing = state.cart.find((item) => item.id === dish.id);
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return { cart: [...state.cart, { ...dish, quantity: 1 }] };
    }),

  removeFromCart: (dishId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== dishId),
    })),

  incrementQuantity: (dishId) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === dishId ? { ...item, quantity: item.quantity + 1 } : item
      ),
    })),

  decrementQuantity: (dishId) =>
    set((state) => {
      const item = state.cart.find((i) => i.id === dishId);
      if (item && item.quantity > 1) {
        return {
          cart: state.cart.map((i) =>
            i.id === dishId ? { ...i, quantity: i.quantity - 1 } : i
          ),
        };
      }
      return { cart: state.cart.filter((i) => i.id !== dishId) };
    }),

  clearCart: () => set({ cart: [] }),

  setCategory: (category) => set({ selectedCategory: category }),

  setSortOrder: (order) => set({ sortOrder: order }),

  getFilteredDishes: () => {
    const state = get();
    let filtered = [...state.dishes];

    if (state.selectedCategory !== 'all') {
      filtered = filtered.filter((d) => d.category === state.selectedCategory);
    }

    if (state.sortOrder === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (state.sortOrder === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  },

  getTotalPrice: () => {
    return get().cart.reduce((total, item) => total + item.price * item.quantity, 0);
  },

  getTotalCalories: () => {
    return get().cart.reduce((total, item) => total + item.calories * item.quantity, 0);
  },

  getTotalItems: () => {
    return get().cart.reduce((total, item) => total + item.quantity, 0);
  },
}));
