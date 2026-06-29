import { useStore } from "../zustand/store";

const Header = () => {
  const switchTheme = useStore((store) => store.switchTheme);

  return (
    <div>
      <button onClick={() => switchTheme()}>Change theme</button>
    </div>
  );
};

export default Header;
