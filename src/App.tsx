import { useEffect } from "react";
import "./App.css";
import List from "./components/List";
import { useStore } from "./zustand/store";
import Header from "./components/Header";

function App() {
  const theme = useStore((store) => store.theme);

  useEffect(() => {
    const root = document.querySelector("#root");
    if (theme === "dark") {
      root?.classList.add("dark");
    } else {
      root?.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div
      className={` bg-white text-black dark:bg-amber-950 dark:text-white ${theme === "light" ? "white" : "dark"}`}>
      <Header />
      <List />
    </div>
  );
}

export default App;
