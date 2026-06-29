import type { StateCreator } from "zustand";
import type { TTheme } from "../types";
import type { TCartSlice } from "./cartSlice";

export type TThemeSlice = {
  theme: TTheme;
  switchTheme: () => void;
};

export const themeSlice: StateCreator<
  TCartSlice & TThemeSlice,
  [["zustand/immer", never], never],
  [],
  TThemeSlice
> = (set) => {
  return {
    theme: "light",
    switchTheme: () => {
      set((state) => {
        state.theme = state.theme === "light" ? "dark" : "light";
      });
    },
  };
};
