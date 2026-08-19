import type { ChangeEvent } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder }: SearchBarProps) {
  function handleChange(e: ChangeEvent<HTMLInputElement>): void {
    onChange(e.target.value);
  }

  return (
    <input
      type="text"
      className="search-bar"
      value={value}
      onChange={handleChange}
      placeholder={placeholder ?? "Search..."}
      aria-label="Search characters"
    />
  );
}
