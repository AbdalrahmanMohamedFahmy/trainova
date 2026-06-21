"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";

type SearchBoxProps = {
  placeholder?: string;
  onSearch?: (value: string) => void;
  delay?: number;
  defaultValue?: string;
  className?: string;
};

export default function SearchBox({
  placeholder = "Search...",
  onSearch,
  delay = 500,
  defaultValue = "",
  className = "",
}: SearchBoxProps) {
  const [query, setQuery] = useState(defaultValue);
  const [debounced, setDebounced] = useState(defaultValue);

  // debounce logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(query);
    }, delay);

    return () => clearTimeout(timer);
  }, [query, delay]);

  // send value to parent
  useEffect(() => {
    onSearch?.(debounced);
  }, [debounced, onSearch]);

  return (
    <div className={`relative w-64 ${className}`}>
      <Search
        size={16}
        className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full bg-white/10 text-white px-10 py-2 rounded-md outline-none"
      />
    </div>
  );
}