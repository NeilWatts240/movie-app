import { useState, useEffect } from "react";
import styles from "./SearchBar.module.css";

type SearchBarProps = {
  onSearch: (query: string) => void;
  placeholder?: string;
};

const SearchBar = ({
  onSearch,
  placeholder = "Поиск фильмов...",
}: SearchBarProps) => {
  const [value, setValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value);
    }, 500);

    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <div className={styles.searchBar}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className={styles.input}
      />
      {value && (
        <button onClick={() => setValue("")} className={styles.clear}>
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
