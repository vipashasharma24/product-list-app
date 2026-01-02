import { useState, useEffect } from "react";

export default function SearchBar({ setSearchTerm }) {
  const [term, setTerm] = useState("");

  useEffect(() => {
    const debounce = setTimeout(() => {
      setSearchTerm(term);
    }, 500); // 500ms debounce

    return () => clearTimeout(debounce);
  }, [term]);

  return <input className="search-bar" placeholder="Search products..." value={term} onChange={(e) => setTerm(e.target.value)} />;
}
