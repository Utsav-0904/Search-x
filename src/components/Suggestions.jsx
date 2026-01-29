import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import './SearchResults.css'; // Use the same CSS as SearchResults
const Suggestions = ({ 
  suggestions, 
  selectedIndex, 
  onSuggestionClick, 
  onMouseEnter, 
  query,
  suggestionsRef 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    if (suggestions.length > 0) {
      setIsVisible(false);
      const timer = setTimeout(() => setIsVisible(true), 50);
      return () => clearTimeout(timer);
    }
  }, [suggestions]);
  if (!query.trim()) {
    return (
      <div className="results-container">
        <div className="no-search-state">
          <FaSearch className="no-search-icon" />
          <p>Start typing to see recommendations</p>
        </div>
      </div>
    );
  }
  if (suggestions.length === 0) {
    return (
      <div className="results-container">
        <div className={`results ${isVisible ? 'fade-in' : ''}`}>
          <div className="results-header">
            <FaSearch /> Recommendation results for "{query}"
          </div>
          <div className="no-results">
            <FaSearch className="no-results-icon" />
            <p>No recommendations found</p>
            <span className="no-results-hint">Try typing more characters</span>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="results-container">
      <div className={`results ${isVisible ? 'fade-in' : ''}`} ref={suggestionsRef}>
        <div className="results-header">
          <FaSearch /> Recommendation results for "{query}"
        </div>
        <div className="results-list">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className={`result-item ${index === selectedIndex ? 'selected' : ''}`}
              onClick={() => onSuggestionClick(suggestion)}
              onMouseEnter={() => onMouseEnter && onMouseEnter(index)}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <span className="result-number">{index + 1}</span>
              <span className="result-text">{suggestion}</span>
              <button 
                className="copy-btn" 
                onClick={(e) => {
                  e.stopPropagation();
                  navigator.clipboard?.writeText(suggestion);
                }}
                title="Copy to clipboard"
              >
                Copy
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Suggestions;

