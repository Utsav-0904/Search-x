import React, { useEffect, useRef, useState } from 'react';
import SearchModes from './SearchModes.jsx';
import SearchInput from './SearchInput.jsx';
import Suggestions from './Suggestions.jsx';
import SearchResults from './SearchResults.jsx';
import LoadingIndicator from './LoadingIndicator.jsx';
import DatabaseSelector from './DatabaseSelector.jsx';
import TrieSearchEngine from '../utils/TrieSearchEngine.js';
import { 
  useSearchState, 
  useKeyboardNavigation 
} from '../hooks/useSearchHooks.js';
import './SearchPage.css';
const SearchPage = ({ selectedDatabase, databases, onDatabaseSelect }) => {
  const searchEnginesRef = useRef(new Map());
  const [currentSearchEngine, setCurrentSearchEngine] = useState(null);
  const {
    query,
    setQuery,
    suggestions,
    setSuggestions,
    searchMode,
    setSearchMode,
    results,
    setResults,
    selectedIndex,
    setSelectedIndex,
    isLoading,
    setIsLoading
  } = useSearchState();
  const inputRef = useRef(null);
  useEffect(() => {
    if (!searchEnginesRef.current.has(selectedDatabase)) {
      const searchEngine = new TrieSearchEngine(selectedDatabase, selectedDatabase !== 'default');
      searchEnginesRef.current.set(selectedDatabase, searchEngine);
    }
    setCurrentSearchEngine(searchEnginesRef.current.get(selectedDatabase));
  }, [selectedDatabase]);
  const handleSearch = () => {
    if (!query.trim() || !currentSearchEngine) return;
    setIsLoading(true);
    if (searchMode === 'exact') {
      const found = currentSearchEngine.exactSearch(query);
      setResults(found ? [query] : []);
    } else if (searchMode === 'fuzzy') {
      const fuzzyResults = currentSearchEngine.fuzzySearch(query, 2);
      setResults(fuzzyResults);
    }
    setIsLoading(false);
  };
  const handleKeyDown = useKeyboardNavigation(
    searchMode,
    suggestions,
    selectedIndex,
    setSelectedIndex,
    setSuggestions,
    setQuery,
    handleSearch
  );
  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    setSuggestions([]);
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };
  const handleModeChange = (mode) => {
    setSearchMode(mode);
    setResults([]);
    setSuggestions([]);
    setSelectedIndex(-1);
  };
  useEffect(() => {
    if (!currentSearchEngine) return;
    if (searchMode === 'autocomplete' && query) {
      setIsLoading(true);
      const timeoutId = setTimeout(() => {
        const newSuggestions = currentSearchEngine.searchSuggestions(query, 8);
        setSuggestions(newSuggestions);
        setSelectedIndex(-1);
        setIsLoading(false);
      }, 150);
      return () => clearTimeout(timeoutId);
    } else if (searchMode === 'autocomplete' && !query) {
      setSuggestions([]);
      setSelectedIndex(-1);
    } else if (searchMode === 'fuzzy' && query.trim()) {
      setIsLoading(true);
      const timeoutId = setTimeout(() => {
        const fuzzyResults = currentSearchEngine.fuzzySearch(query, 2);
        setResults(fuzzyResults);
        setIsLoading(false);
      }, 300);
      return () => clearTimeout(timeoutId);
    } else if (searchMode === 'exact' && query.trim()) {
      setIsLoading(true);
      const timeoutId = setTimeout(() => {
        const found = currentSearchEngine.exactSearch(query);
        setResults(found ? [query] : []);
        setIsLoading(false);
      }, 200);
      return () => clearTimeout(timeoutId);
    }
  }, [query, searchMode, currentSearchEngine]);
  useEffect(() => {
    if (searchMode === 'autocomplete' && currentSearchEngine) {
      setSuggestions([]);
    }
  }, [currentSearchEngine, searchMode]);
  const currentDbName = databases.find(db => db.id === selectedDatabase)?.name || 'Unknown';
  return (
    <div className="search-page">
      <div className="search-interface">
        <div className="search-top-controls">
            <DatabaseSelector
              selectedDatabase={selectedDatabase}
              databases={databases}
              onDatabaseSelect={onDatabaseSelect}
              label="Database"
            />
            <SearchModes 
              searchMode={searchMode}
              onModeChange={handleModeChange}
            />
        </div>
        <div className="search-input-section">
          <div className="input-section">
            <SearchInput
              ref={inputRef}
              query={query}
              setQuery={setQuery}
              onKeyDown={handleKeyDown}
              onSearch={handleSearch}
              searchMode={searchMode}
              isLoading={isLoading}
            />
            {isLoading && <LoadingIndicator />}
          </div>
        </div>
        {searchMode === 'autocomplete' && (
          <div className="suggestions-section">
            <Suggestions
              suggestions={suggestions}
              selectedIndex={selectedIndex}
              onSuggestionClick={handleSuggestionClick}
              query={query}
            />
          </div>
        )}
        {(searchMode === 'exact' || searchMode === 'fuzzy') && (
          <div className="results-section">
            <SearchResults
              results={results}
              searchMode={searchMode}
              query={query}
            />
          </div>
        )}
      </div>
    </div>
  );
};
export default SearchPage;

