import { useState } from "react";
import type { SearchBarProps } from "../types/pokemon";

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [id, setId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (id) {
      onSearch(Number(id));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        placeholder="Buscar number"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  );
};

export default SearchBar;
