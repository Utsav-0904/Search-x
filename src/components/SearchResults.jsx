import React, { useState, useEffect } from 'react';
import { FaBullseye, FaRedo, FaSearch } from 'react-icons/fa';
import './SearchResults.css';
const SearchResults = ({ results, query, searchMode }) => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    if (query.trim()) {
      setIsVisible(false);
      const timer = setTimeout(() => setIsVisible(true), 50);
      return () => clearTimeout(timer);
    }
  }, [results, query]);
  const getModeIcon = () => {
    switch(searchMode) {
      case 'autocomplete': return <FaSearch />;
      case 'exact': return <FaBullseye />;
      case 'fuzzy': return <FaRedo />;
      default: return <FaSearch />;
    }
  };
  const getModeLabel = () => {
    switch(searchMode) {
      case 'autocomplete': return 'Recommendation';
      case 'exact': return 'Exact Search';
      case 'fuzzy': return 'Fuzzy';
      default: return 'Search';
    }
  };
  if (!query.trim()) {
    return (
      <div className="results-container">
        <div className="no-search-state">
          <FaSearch className="no-search-icon" />
          <p>Enter a search term to see results</p>
        </div>
      </div>
    );
  }
  return (
    <div className="results-container">
      <div className={`results ${isVisible ? 'fade-in' : ''}`}>
        <div className="results-header">
          {getModeIcon()} {getModeLabel()} results for "{query}"
        </div>
        {results.length === 0 ? (
          <div className="no-results">
            <FaSearch className="no-results-icon" />
            <p>No results found</p>
            <span className="no-results-hint">Try different keywords or search mode</span>
          </div>
        ) : (
          <div className="results-list">
            {results.map((result, index) => (
              <div 
                key={index} 
                className="result-item"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <span className="result-number">{index + 1}</span>
                <span className="result-text">{result}</span>
                <button 
                  className="copy-btn" 
                  onClick={() => navigator.clipboard?.writeText(result)}
                  title="Copy to clipboard"
                >
                  Copy
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default SearchResults;

