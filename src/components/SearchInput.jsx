import React, { forwardRef } from 'react';
import { FaSearch } from 'react-icons/fa';
const SearchInput = forwardRef(({ 
  query, 
  setQuery, 
  onKeyDown, 
  searchMode, 
  isLoading, 
  onSearch
}, ref) => {
  const getPlaceholder = () => {
    switch (searchMode) {
      case 'autocomplete':
        return 'Type to search... (e.g., "javascript")';
      case 'exact':
        return 'Enter exact term... (e.g., "machine learning")';
      case 'fuzzy':
        return 'Search with typos allowed... (e.g., "javascrip", "machne lerning")';
      default:
        return 'Type to search...';
    }
  };
  return (
    <div className="search-input-container">
      <input
        ref={ref}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={getPlaceholder()}
        className="search-input"
        autoComplete="off"
      />
      {searchMode !== 'autocomplete' && (
        <button onClick={onSearch} className="search-button" disabled={isLoading}>
          {isLoading ? '...' : <FaSearch />}
        </button>
      )}
    </div>
  );
});
SearchInput.displayName = 'SearchInput';
export default SearchInput;

