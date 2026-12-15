import {searchBar} from "../data/massages/en.json";
import { Search, X } from "lucide-react";

const s = searchBar.Placeholder ;


export function SearchBar({
  value = "",
  onChange,
  onClear,
  className = "",
}) {
  return (
    <div
      className={`group flex items-center gap-2 w-48 focus-within:w-64 bg-surface text-text border border-border focus-within:border-accent focus-within:shadow-[0_0_14px_color-mix(in_srgb,var(--accent)_22%,transparent)] rounded-md px-2.5 py-1.5 text-sm transition-all duration-200 ${className}`}
    >
      <Search className="w-4 h-4 text-muted group-focus-within:text-accent transition-colors shrink-0" />

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={s}
        className="w-full bg-transparent text-text placeholder:text-muted focus:outline-none text-sm"
      />

      {value && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="text-muted hover:text-text transition-colors cursor-pointer shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}