import React, { useState, useRef, useEffect } from 'react';
import { FaEdit, FaPlus, FaSearch, FaDatabase, FaList, FaTrash } from 'react-icons/fa';
import DatabaseSelector from './DatabaseSelector.jsx';
import TrieSearchEngine from '../utils/TrieSearchEngine.js';
import './DataEntryPage.css';
const DataEntryPage = ({ selectedDatabase, databases, onDatabaseSelect }) => {
  const searchEnginesRef = useRef(new Map());
  const [currentSearchEngine, setCurrentSearchEngine] = useState(null);
  const [newEntry, setNewEntry] = useState('');
  const [bulkEntries, setBulkEntries] = useState('');
  const [entryMode, setEntryMode] = useState('single');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [allEntries, setAllEntries] = useState([]);
  const [searchFilter, setSearchFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');
  useEffect(() => {
    if (!searchEnginesRef.current.has(selectedDatabase)) {
      const searchEngine = new TrieSearchEngine(selectedDatabase, selectedDatabase !== 'default');
      searchEnginesRef.current.set(selectedDatabase, searchEngine);
    }
    const engine = searchEnginesRef.current.get(selectedDatabase);
    setCurrentSearchEngine(engine);
    const entries = engine.getAllEntries();
    setAllEntries(entries);
  }, [selectedDatabase]);
  useEffect(() => {
    if (successMessage || errorMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage('');
        setErrorMessage('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, errorMessage]);
  const handleSingleEntrySubmit = async (e) => {
    e.preventDefault();
    if (!newEntry.trim() || !currentSearchEngine) return;
    setIsSubmitting(true);
    try {
      const trimmedEntry = newEntry.trim();
      if (trimmedEntry.length < 2) {
        setErrorMessage('Entry must be at least 2 characters long');
        return;
      }
      const success = currentSearchEngine.addEntry(trimmedEntry);
      if (success) {
        setSuccessMessage(`Successfully added: "${trimmedEntry}"`);
        setNewEntry('');
        const updatedEntries = currentSearchEngine.getAllEntries();
        setAllEntries(updatedEntries);
      } else {
        setErrorMessage('Entry already exists or is invalid');
      }
    } catch (error) {
      setErrorMessage('Error adding entry: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleBulkEntrySubmit = async (e) => {
    e.preventDefault();
    if (!bulkEntries.trim() || !currentSearchEngine) return;
    setIsSubmitting(true);
    try {
      const entries = bulkEntries
        .split('\n')
        .map(entry => entry.trim())
        .filter(entry => entry.length >= 2);
      if (entries.length === 0) {
        setErrorMessage('No valid entries found (each entry must be at least 2 characters)');
        return;
      }
      let addedCount = 0;
      let duplicateCount = 0;
      entries.forEach(entry => {
        const success = currentSearchEngine.addEntry(entry);
        if (success) {
          addedCount++;
        } else {
          duplicateCount++;
        }
      });
      if (addedCount > 0) {
        setSuccessMessage(`Successfully added ${addedCount} entries${duplicateCount > 0 ? ` (${duplicateCount} duplicates skipped)` : ''}`);
        setBulkEntries('');
        const updatedEntries = currentSearchEngine.getAllEntries();
        setAllEntries(updatedEntries);
      } else {
        setErrorMessage('All entries already exist or are invalid');
      }
    } catch (error) {
      setErrorMessage('Error adding entries: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleRemoveEntry = (entryToRemove) => {
    if (!currentSearchEngine) return;
    const success = currentSearchEngine.removeEntry(entryToRemove);
    if (success) {
      const updatedEntries = currentSearchEngine.getAllEntries();
      setAllEntries(updatedEntries);
      setSuccessMessage(`Removed: "${entryToRemove}"`);
    } else {
      setErrorMessage('Failed to remove entry');
    }
  };
  const handleClearAll = () => {
    if (!currentSearchEngine) return;
    const confirmed = window.confirm('Are you sure you want to clear all entries? This action cannot be undone.');
    if (confirmed) {
      const entries = currentSearchEngine.getAllEntries();
      entries.forEach(entry => currentSearchEngine.removeEntry(entry));
      setAllEntries([]);
      setSuccessMessage('All entries cleared');
    }
  };
  const filteredAndSortedEntries = allEntries
    .filter(entry => 
      entry.toLowerCase().includes(searchFilter.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortOrder) {
        case 'alphabetical':
          return a.localeCompare(b);
        case 'oldest':
          return 0;
        case 'newest':
        default:
          return 0;
      }
    });
  const currentDbName = databases.find(db => db.id === selectedDatabase)?.name || 'Unknown';
  return (
    <div className="data-entry-page">
      <DatabaseSelector
        selectedDatabase={selectedDatabase}
        databases={databases}
        onDatabaseSelect={onDatabaseSelect}
        label="Select Database for Data Entry"
      />
      <div className="mode-selector">
        <button
          className={`mode-btn ${entryMode === 'single' ? 'active' : ''}`}
          onClick={() => setEntryMode('single')}
        >
          Single Entry
        </button>
        <button
          className={`mode-btn ${entryMode === 'bulk' ? 'active' : ''}`}
          onClick={() => setEntryMode('bulk')}
        >
          Bulk Entry
        </button>
      </div>
      {successMessage && (
        <div className="message success-message">
          <span className="message-icon">Success</span>
          {successMessage}
        </div>
      )}
      {errorMessage && (
        <div className="message error-message">
          <span className="message-icon">Error</span>
          {errorMessage}
        </div>
      )}
      <div className="entry-forms">
        {entryMode === 'single' ? (
          <form className="single-entry-form" onSubmit={handleSingleEntrySubmit}>
            <div className="form-group">
              <label htmlFor="single-entry" className="form-label">
                Add New Entry
              </label>
              <div className="input-wrapper">
                <input
                  id="single-entry"
                  type="text"
                  value={newEntry}
                  onChange={(e) => setNewEntry(e.target.value)}
                  placeholder="Enter text to add to database..."
                  className="entry-input"
                  disabled={isSubmitting}
                />
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={isSubmitting || !newEntry.trim()}
                >
                  {isSubmitting ? 'Adding...' : 'Add Entry'}
                </button>
              </div>
            </div>
          </form>
        ) : (
          <form className="bulk-entry-form" onSubmit={handleBulkEntrySubmit}>
            <div className="form-group">
              <label htmlFor="bulk-entries" className="form-label">
                Bulk Add Entries (one per line)
              </label>
              <textarea
                id="bulk-entries"
                value={bulkEntries}
                onChange={(e) => setBulkEntries(e.target.value)}
                placeholder="Enter multiple entries, one per line...&#10;Example:&#10;Apple&#10;Banana&#10;Cherry"
                className="bulk-textarea"
                rows={8}
                disabled={isSubmitting}
              />
              <div className="bulk-actions">
                <div className="bulk-info">
                  {bulkEntries.split('\n').filter(line => line.trim().length >= 2).length} valid entries
                </div>
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={isSubmitting || !bulkEntries.trim()}
                >
                  {isSubmitting ? 'Adding...' : 'Add All Entries'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
      <div className="entries-management">
        <div className="management-header">
          <h2 className="management-title">Current Entries ({allEntries.length})</h2>
          <div className="management-actions">
            <button
              className="clear-all-btn"
              onClick={handleClearAll}
              disabled={allEntries.length === 0}
            >
              Clear All
            </button>
          </div>
        </div>
        <div className="entries-controls">
          <div className="search-control">
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search entries..."
              className="search-input"
            />
          </div>
          <div className="sort-control">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="sort-select"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
          </div>
        </div>
        <div className="entries-list">
          {filteredAndSortedEntries.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><FaEdit /></div>
              <div className="empty-message">
                {allEntries.length === 0 
                  ? 'No entries yet. Add some data to get started!'
                  : 'No entries match your search.'
                }
              </div>
            </div>
          ) : (
            <div className="entries-grid">
              {filteredAndSortedEntries.map((entry, index) => (
                <div key={`${entry}-${index}`} className="entry-item">
                  <span className="entry-text">{entry}</span>
                  <button
                    className="remove-entry-btn"
                    onClick={() => handleRemoveEntry(entry)}
                    title="Remove this entry"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default DataEntryPage;

