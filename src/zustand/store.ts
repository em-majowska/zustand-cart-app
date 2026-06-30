import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
// import type { TProduct } from "../types";
// import axios from "axios";
import { cartSlice, type TCartSlice } from "../slices/cartSlice";
import { themeSlice, type TThemeSlice } from "../slices/themeSlice";

export type TStore = TCartSlice & TThemeSlice;
// type TStore = {
//   products: TProduct[];
//   isLoading: boolean;
//   error: null | string;
//   theme: TTheme;
//   switchTheme: () => void;
//   fetchProducts: () => Promise<void>;
//   addProduct: (product: TProduct) => void;
//   removeProduct: (product: TProduct) => void;
// };

// const myStore = (set) => {
//   return {
//     products: [],
//     isLoading: true,
//     error: null,
//     theme: "light",
//   };
// };

export const useStore = create<TStore>()(
  devtools(
    immer((...args) => ({
      ...cartSlice(...args),
      ...themeSlice(...args),
    })),
  ),
);
// devtools(
//   immer((set) => {
//     return {
//       products: [],
//       isLoading: true,
//       error: null,
//       theme: "light",
//       switchTheme: () => {
//         set((state) => {
//           state.theme = state.theme === "light" ? "dark" : "light";
//         });
//       },
//       fetchProducts: async () => {
//         try {
//           const { data } = await axios.get<{ products: TProduct[] }>(
//             "https://dummyjson.com/products",
//           );

//           const products: TProduct[] = data.products.map((p) => ({
//             ...p,
//             quantity: 0,
//           }));
//           set((state) => {
//             state.products = products;
//           });
//         } catch (error) {
//           set((state) => {
//             state.error =
//               error instanceof Error
//                 ? error.message
//                 : "Une erreur est survenue";
//           });
//         } finally {
//           set((state) => {
//             state.isLoading = false;
//           });
//         }
//       },
//       addProduct: (product: TProduct) => {
//         set((state) => {
//           const i = state.products.findIndex((p) => p.id === product.id);
//           state.products[i].quantity++;
//         });
//       },
//       removeProduct: (product: TProduct) => {
//         set((state) => {
//           const i = state.products.findIndex((p) => p.id === product.id);
//           state.products[i].quantity--;
//         });
//       },
//     };
//   }),
// ),
