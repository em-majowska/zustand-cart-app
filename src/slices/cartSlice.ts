import { type StateCreator } from "zustand";
import type { TProduct } from "../types";
import axios from "axios";
import type { TStore } from "../zustand/store";

export type TCartSlice = {
  products: TProduct[];
  isLoading: boolean;
  error: null | string;
  fetchProducts: () => Promise<void>;
  addProduct: (id: TProduct["id"]) => void;
  removeProduct: (id: TProduct["id"]) => void;
};

export const cartSlice: StateCreator<
  TStore,
  [["zustand/immer", never], never],
  [],
  TCartSlice
> = (set) => {
  return {
    products: [],
    isLoading: true,
    error: null,

    fetchProducts: async () => {
      try {
        const { data } = await axios.get<{ products: TProduct[] }>(
          "https://dummyjson.com/products",
        );

        const products: TProduct[] = data.products.map((p) => ({
          ...p,
          quantity: 0,
        }));
        set(
          (state) => {
            state.products = products;
          },
          false,
          "fetchProducts/fulfilled",
        );
      } catch (error) {
        set((state) => {
          state.error =
            error instanceof Error ? error.message : "Une erreur est survenue";
        });
      } finally {
        set(
          (state) => {
            state.isLoading = false;
          },
          false,
          "fetchProducts/stopLoading",
        );
      }
    },
    addProduct: (id) => {
      set((state) => {
        const i = state.products.findIndex((p) => p.id === id);
        state.products[i].quantity++;
      });
    },
    removeProduct: (id) => {
      set((state) => {
        const i = state.products.findIndex((p) => p.id === id);
        if (state.products[i].quantity > 0) {
          state.products[i].quantity--;
        }
      });
    },
  };
};
