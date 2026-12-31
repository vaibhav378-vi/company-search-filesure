import { Search, X } from "lucide-react";

function SearchBar({ value, onChange, onSearch, onClear }) {
  return (
    <form className="search-form" onSubmit={onSearch}>
      <Search size={20} className="search-icon" />

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by company name, previous name or CIN..."
        aria-label="Search companies"
      />

      {value && (
        <button
          type="button"
          className="clear-search"
          onClick={onClear}
          aria-label="Clear search"
        >
          <X size={17} />
        </button>
      )}

      <button type="submit" className="search-button">
        Search
      </button>
    </form>
  );
}

export default SearchBar;