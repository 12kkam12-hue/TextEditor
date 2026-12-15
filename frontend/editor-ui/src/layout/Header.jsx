import { DeleteButton } from "../components/DeleteButton";
import { SaveButton } from "../components/SaveButton";
import { RedoButton } from "../components/RedoButton";
import { UndoButton } from "../components/UndoButton";
import { SearchBar } from "../components/SearchBar";
import { ThemeToggle } from "../components/ThemeToggle";
import { useTheme } from "../hooks/useTheme";

export const Header = () => {
  const { theme, setTheme, themes } = useTheme("dark");

  return (
    <header className="sticky top-0 z-20 w-full flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-surface/90 backdrop-blur-sm border-b border-border">
      <div className="flex flex-wrap items-center gap-2.5">
        <DeleteButton />
        <SaveButton />
        <RedoButton />
        <UndoButton />
      </div>

      <div className="flex items-center gap-2.5">
        <SearchBar />
        <ThemeToggle theme={theme} setTheme={setTheme} themes={themes} />
      </div>
    </header>
  );
};