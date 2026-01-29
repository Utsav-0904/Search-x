import { useState, useEffect, useRef } from 'react';
export const useSearchEngine = (TrieSearchEngine) => {
  const searchEngineRef = useRef(new TrieSearchEngine());
  return searchEngineRef.current;
};
export const useSearchState = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [searchMode, setSearchMode] = useState('autocomplete');
  const [results, setResults] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);
  return {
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
  };
};
export const useModalState = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEntry, setNewEntry] = useState('');
  const [addSuccess, setAddSuccess] = useState(false);
  const [showManageModal, setShowManageModal] = useState(false);
  const [managedEntries, setManagedEntries] = useState([]);
  return {
    showAddModal,
    setShowAddModal,
    newEntry,
    setNewEntry,
    addSuccess,
    setAddSuccess,
    showManageModal,
    setShowManageModal,
    managedEntries,
    setManagedEntries
  };
};
export const useKeyboardNavigation = (
  searchMode,
  suggestions,
  selectedIndex,
  setSelectedIndex,
  setSuggestions,
  setQuery,
  handleSearch
) => {
  const handleKeyDown = (e) => {
    if (searchMode === 'autocomplete' && suggestions.length > 0) {
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev => 
            prev < suggestions.length - 1 ? prev + 1 : 0
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => 
            prev > 0 ? prev - 1 : suggestions.length - 1
          );
          break;
        case 'Enter':
          e.preventDefault();
          if (selectedIndex >= 0) {
            setQuery(suggestions[selectedIndex]);
            setSuggestions([]);
            setSelectedIndex(-1);
          } else {
            handleSearch();
          }
          break;
        case 'Escape':
          setSuggestions([]);
          setSelectedIndex(-1);
          break;
      }
    } else if (e.key === 'Enter') {
      handleSearch();
    }
  };
  return handleKeyDown;
};

