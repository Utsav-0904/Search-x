import React from 'react';
import './StatsPanel.css';
const StatsPanel = ({ searchEngine, onClose }) => {
  if (!searchEngine) return null;
  const stats = searchEngine.getStats();
  return (
    <div className="stats-panel">
      <div className="stats-header">
        <h3>Search Engine Statistics</h3>
        <button className="close-btn" onClick={onClose} title="Close Stats">
          ×
        </button>
      </div>
      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-label">Total Entries:</span>
          <span className="stat-value">{stats.totalEntries}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Trie Nodes:</span>
          <span className="stat-value">{stats.trieNodes}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Memory Efficient:</span>
          <span className="stat-value">Yes</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Search Complexity:</span>
          <span className="stat-value">{stats.searchComplexity}</span>
        </div>
      </div>
    </div>
  );
};
export default StatsPanel;

