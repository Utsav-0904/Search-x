import React, { useEffect, useRef } from 'react';
import './SearchEngine.css';
import SearchModes from './SearchModes.jsx';
import SearchInput from './SearchInput.jsx';
import Suggestions from './Suggestions.jsx';
import SearchResults from './SearchResults.jsx';
import LoadingIndicator from './LoadingIndicator.jsx';
import StatsPanel from './StatsPanel.jsx';
import AddEntryModal from './AddEntryModal.jsx';
import ManageEntriesModal from './ManageEntriesModal.jsx';
import TrieSearchEngine from '../utils/TrieSearchEngine.js';
import { 
  useSearchState, 
  useModalState, 
  useKeyboardNavigation 
} from '../hooks/useSearchHooks.js';
const SearchEngine = () => {
  const searchEngineRef = useRef(new TrieSearchEngine());
  const inputRef = useRef(null);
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
    showStats,
    setShowStats,
    isLoading,
    setIsLoading
  } = useSearchState();
  const {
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
  } = useModalState();
  const handleSearch = () => {
    if (!query.trim()) return;
    setIsLoading(true);
    if (searchMode === 'exact') {
      const found = searchEngineRef.current.exactSearch(query);
      setResults(found ? [query] : []);
    } else if (searchMode === 'fuzzy') {
      const fuzzyResults = searchEngineRef.current.fuzzySearch(query, 2);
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
    if (mode === 'autocomplete' && !query) {
      const popularSuggestions = searchEngineRef.current.getPopularSuggestions(8);
      setSuggestions(popularSuggestions);
    }
  };
  const handleToggleStats = () => {
    setShowStats(!showStats);
  };
  const handleShowAddModal = () => {
    setShowAddModal(true);
  };
  const handleAddEntry = () => {
    const trimmedEntry = newEntry.trim();
    if (trimmedEntry.length < 2) {
      alert('Entry must be at least 2 characters long');
      return;
    }
    const success = searchEngineRef.current.addEntry(trimmedEntry);
    if (success) {
      setAddSuccess(true);
      setNewEntry('');
      setTimeout(() => {
        setShowAddModal(false);
        setAddSuccess(false);
      }, 1500);
    } else {
      alert('Entry already exists or is invalid');
    }
  };
  const handleCloseAddModal = () => {
    setShowAddModal(false);
    setNewEntry('');
    setAddSuccess(false);
  };
  const handleModalKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddEntry();
    } else if (e.key === 'Escape') {
      handleCloseAddModal();
    }
  };
  const handleShowManageModal = () => {
    const entries = searchEngineRef.current.getAllEntries();
    setManagedEntries(entries);
    setShowManageModal(true);
  };
  const handleRemoveEntry = (entryToRemove) => {
    const success = searchEngineRef.current.removeEntry(entryToRemove);
    if (success) {
      const updatedEntries = searchEngineRef.current.getAllEntries();
      setManagedEntries(updatedEntries);
    }
  };
  const handleCloseManageModal = () => {
    setShowManageModal(false);
    setManagedEntries([]);
  };
  useEffect(() => {
    if (searchMode === 'autocomplete' && query) {
      setIsLoading(true);
      const timeoutId = setTimeout(() => {
        const newSuggestions = searchEngineRef.current.searchSuggestions(query, 8);
        setSuggestions(newSuggestions);
        setSelectedIndex(-1);
        setIsLoading(false);
      }, 150);
      return () => clearTimeout(timeoutId);
    } else if (searchMode === 'autocomplete' && !query) {
      const popularSuggestions = searchEngineRef.current.getPopularSuggestions(8);
      setSuggestions(popularSuggestions);
      setSelectedIndex(-1);
    } else if (searchMode === 'fuzzy' && query.trim()) {
      setIsLoading(true);
      const timeoutId = setTimeout(() => {
        const fuzzyResults = searchEngineRef.current.fuzzySearch(query, 2);
        setResults(fuzzyResults);
        setIsLoading(false);
      }, 300);
      return () => clearTimeout(timeoutId);
    } else if (searchMode === 'exact' && query.trim()) {
      setIsLoading(true);
      const timeoutId = setTimeout(() => {
        const found = searchEngineRef.current.exactSearch(query);
        setResults(found ? [query] : []);
        setIsLoading(false);
      }, 200);
      return () => clearTimeout(timeoutId);
    }
  }, [query, searchMode]);
  useEffect(() => {
    if (searchMode === 'autocomplete') {
      const popularSuggestions = searchEngineRef.current.getPopularSuggestions(8);
      setSuggestions(popularSuggestions);
    }
  }, []);
  return (
    <div className="search-engine">
      <div className="search-container">
        <h1 className="main-title">Trie Search Engine</h1>
        <p className="subtitle">Powered by Trie Data Structure</p>
        {}
        <SearchModes 
          searchMode={searchMode}
          onModeChange={handleModeChange}
        />
        {}
        <SearchInput
          ref={inputRef}
          query={query}
          setQuery={setQuery}
          onKeyDown={handleKeyDown}
          onSearch={handleSearch}
          searchMode={searchMode}
          isLoading={isLoading}
        />
        {}
        {isLoading && <LoadingIndicator />}
        {}
        {searchMode === 'autocomplete' && (
          <Suggestions
            suggestions={suggestions}
            selectedIndex={selectedIndex}
            onSuggestionClick={handleSuggestionClick}
            query={query}
          />
        )}
        {}
        <SearchResults
          results={results}
          searchMode={searchMode}
          query={query}
        />
        {}
        <div className="controls">
          <button 
            className="control-btn stats-btn" 
            onClick={handleToggleStats}
          >
            {showStats ? 'Hide Stats' : 'Show Stats'}
          </button>
          <button 
            className="control-btn add-btn" 
            onClick={handleShowAddModal}
          >
            Add Entry
          </button>
          <button 
            className="control-btn manage-btn" 
            onClick={handleShowManageModal}
          >
            Manage Entries
          </button>
        </div>
        {}
        {showStats && (
          <StatsPanel 
            searchEngine={searchEngineRef.current}
            onClose={() => setShowStats(false)}
          />
        )}
        {}
      </div>
      {}
      <AddEntryModal
        show={showAddModal}
        newEntry={newEntry}
        setNewEntry={setNewEntry}
        addSuccess={addSuccess}
        onAdd={handleAddEntry}
        onClose={handleCloseAddModal}
        onKeyDown={handleModalKeyDown}
      />
      <ManageEntriesModal
        show={showManageModal}
        entries={managedEntries}
        onRemove={handleRemoveEntry}
        onClose={handleCloseManageModal}
      />
    </div>
  );
};
export default SearchEngine;

