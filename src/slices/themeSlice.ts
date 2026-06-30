import type { StateCreator } from "zustand";
import type { TTheme } from "../types";
import type { TStore } from "../zustand/store";

export type TThemeSlice = {
  theme: TTheme;
  switchTheme: () => void;
};

export const themeSlice: StateCreator<
  TStore,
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
