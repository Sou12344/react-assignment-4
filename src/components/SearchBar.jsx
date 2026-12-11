function SearchBar({ cityInput, onCityInputChange, onSearch, isLoading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(cityInput);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search-input"
        placeholder="Enter city name (e.g., Kolkata, Delhi, London)..."
        value={cityInput}
        onChange={(e) => onCityInputChange(e.target.value)}
        disabled={isLoading}
      />
      <button type="submit" className="search-btn" disabled={isLoading}>
        {isLoading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}

export default SearchBar;