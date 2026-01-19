import React from "react";

const SearchBar = ({ search, setSearch, setPage }) => {
  return (
    <div className="flex justify-center mb-6">
      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => {
          setPage(1);
          setSearch(e.target.value);
        }}
        className="p-2 border rounded w-1/2"
      />
    </div>
  );
};

export default SearchBar;
