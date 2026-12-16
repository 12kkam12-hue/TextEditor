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
    <header className="sticky top-3 z-20 mx-4 mt-3 flex flex-wrap items-center justify-between gap-3 px-3 py-2 rounded-xl bg-surface/60 backdrop-blur-xl border border-border shadow-lg shadow-black/10">      <div className="flex flex-wrap items-center gap-2.5">
      <DeleteButton />
      <SaveButton />
      <RedoButton />
      <UndoButton />
    </div>

      <div className="flex items-center gap-2.5">
        <SearchBar />
        <BackgroundPicker api={bgApi} />
        <ThemeToggle theme={theme} setTheme={setTheme} themes={themes} />
      </div>
    </header>
  );
};