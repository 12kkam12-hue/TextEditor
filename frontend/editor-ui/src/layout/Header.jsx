import { DeleteButton } from "../components/DeleteButton";
import { SaveButton } from "../components/SaveButton";
import { RedoButton } from "../components/RedoButton";
import { UndoButton } from "../components/UndoButton";
import { SearchBar } from "../components/SearchBar";
import { useTheme } from "../hooks/useTheme";
import { ThemeToggle } from "../components/ThemeToggle";
import { BackgroundPicker } from "../components/BackgroundPicker";

  export const Header = ({ bgApi }) => {
  const { theme, setTheme, themes } = useTheme("dark");

  return (
    <header className="sticky top-2 sm:top-3 z-20 mx-2 sm:mx-4 mt-2 sm:mt-3 flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-2 sm:px-3 py-2 rounded-xl bg-surface/60 backdrop-blur-xl border border-border shadow-lg shadow-black/10">
    <div className="grid grid-cols-4 gap-2 w-full sm:flex sm:w-auto [&>button]:justify-center">
      <DeleteButton />
      <SaveButton />
      <RedoButton />
      <UndoButton />
    </div>

      <div className="flex items-center gap-2 w-full sm:w-auto">
        <SearchBar />
        <BackgroundPicker api={bgApi} />
        <ThemeToggle theme={theme} setTheme={setTheme} themes={themes} />
      </div>
    </header>
  );
};