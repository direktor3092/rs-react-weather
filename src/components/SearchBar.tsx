import { useState } from 'react';
import type { FormEvent } from 'react';

interface SearchBarProps {
  initialValue: string;
  onSearch: (search: string) => void;
}

export function SearchBar({ initialValue, onSearch }: SearchBarProps) {
  const [value, setValue] = useState(initialValue);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        className="search-input"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search characters by name..."
        aria-label="Search characters"
      />
      <button className="search-btn" type="submit">
        Search
      </button>
    </form>
  );
}
