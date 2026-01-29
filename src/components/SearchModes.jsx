import React from 'react';
import './SearchModes.css';
const SearchModes = ({ searchMode, onModeChange }) => {
  const modes = [
    {
      id: 'autocomplete',
      name: 'Recommendation'
    },
    {
      id: 'exact',
      name: 'Exact Search'
    },
    {
      id: 'fuzzy',
      name: 'Fuzzy'
    }
  ];
  return (
    <div className="search-modes">
      {modes.map(mode => (
        <button 
          key={mode.id}
          className={`mode-button ${searchMode === mode.id ? 'active' : ''}`}
          onClick={() => onModeChange(mode.id)}
        >
          <span className="mode-name">{mode.name}</span>
        </button>
      ))}
    </div>
  );
};
export default SearchModes;

