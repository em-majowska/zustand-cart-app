import { type StateCreator } from "zustand";
import type { TProduct } from "../types";
import type { TThemeSlice } from "./themeSlice";
import axios from "axios";

export type TCartSlice = {
  products: TProduct[];
  isLoading: boolean;
  error: null | string;
  fetchProducts: () => Promise<void>;
  addProduct: (product: TProduct) => void;
  removeProduct: (product: TProduct) => void;
};

export const cartSlice: StateCreator<
  TCartSlice & TThemeSlice,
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
        set((state) => {
          state.products = products;
        });
      } catch (error) {
        set((state) => {
          state.error =
            error instanceof Error ? error.message : "Une erreur est survenue";
        });
      } finally {
        set((state) => {
          state.isLoading = false;
        });
      }
    },
    addProduct: (product: TProduct) => {
      set((state) => {
        const i = state.products.findIndex((p) => p.id === product.id);
        state.products[i].quantity++;
      });
    },
    removeProduct: (product: TProduct) => {
      set((state) => {
        const i = state.products.findIndex((p) => p.id === product.id);
        state.products[i].quantity--;
      });
    },
  };
};
