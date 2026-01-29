import React, { useState } from 'react';
import { FaDatabase, FaTrash, FaEdit, FaPlus, FaSearch } from 'react-icons/fa';
import './DatabaseManager.css';
const DatabaseManager = ({
  databases,
  selectedDatabase,
  onCreateDatabase,
  onDeleteDatabase,
  onSelectDatabase
}) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newDbName, setNewDbName] = useState('');
  const [searchFilter, setSearchFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('newest'); // 'newest', 'oldest', 'alphabetical'
  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (newDbName.trim()) {
      onCreateDatabase(newDbName.trim());
      setNewDbName('');
      setShowCreateForm(false);
    }
  };
  const handleDeleteDatabase = (dbId) => {
    if (dbId === 'default') {
      alert('Cannot delete the default database');
      return;
    }
    const dbName = databases.find(db => db.id === dbId)?.name;
    const confirmed = window.confirm(`Are you sure you want to delete "${dbName}"? This action cannot be undone.`);
    if (confirmed) {
      onDeleteDatabase(dbId);
    }
  };
  const filteredAndSortedDatabases = databases
    .filter(db => 
      db.name.toLowerCase().includes(searchFilter.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortOrder) {
        case 'alphabetical':
          return a.name.localeCompare(b.name);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'newest':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });
  return (
    <div className="database-manager">
      {}
      {showCreateForm && (
        <div className="create-database-section">
          <h2 className="create-title">Create New Database</h2>
          <form className="create-db-form" onSubmit={handleCreateSubmit}>
            <div className="form-group">
              <label htmlFor="db-name" className="form-label">
                Database Name
              </label>
              <div className="input-wrapper">
                <input
                  id="db-name"
                  type="text"
                  value={newDbName}
                  onChange={(e) => setNewDbName(e.target.value)}
                  placeholder="Enter database name..."
                  className="db-name-input"
                  autoFocus
                />
                <div className="form-actions">
                  <button type="submit" className="submit-btn" disabled={!newDbName.trim()}>
                    Create
                  </button>
                  <button 
                    type="button" 
                    className="cancel-btn"
                    onClick={() => {
                      setShowCreateForm(false);
                      setNewDbName('');
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      )}
      {}
      <div className="database-controls">
        <div className="search-control">
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Search databases..."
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
        <div className="create-control">
          <button
            className="action-btn create-btn"
            onClick={() => setShowCreateForm(!showCreateForm)}
          >
            <span className="btn-icon">+</span>
            Create Database
          </button>
        </div>
      </div>
      {}
      <div className="database-list-section">
        {filteredAndSortedDatabases.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><FaDatabase /></div>
            <div className="empty-message">
              {databases.length === 0 
                ? 'No databases found. Create your first database to get started!'
                : 'No databases match your search.'
              }
            </div>
          </div>
        ) : (
          <div className="database-grid">
            {filteredAndSortedDatabases.map(db => (
              <div 
                key={db.id} 
                className={`database-card ${selectedDatabase === db.id ? 'active' : ''}`}
              >
                <div className="card-header">
                  <div className="db-icon">
                    {db.id === 'default' ? 'Default' : <FaDatabase />}
                  </div>
                  <div className="db-info">
                    <h3 className="db-name">{db.name}</h3>
                    <div className="db-meta">
                      <span className="db-type">
                        {db.id === 'default' ? 'Default' : 'Custom'}
                      </span>
                      <span className="db-date">
                        Created: {new Date(db.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="card-content">
                  <div className="db-description">
                    {db.id === 'default' 
                      ? 'The default database for your search entries.' 
                      : 'Custom database for specialized search data.'
                    }
                  </div>
                </div>
                <div className="card-actions">
                  <button
                    className={`select-btn ${selectedDatabase === db.id ? 'active' : ''}`}
                    onClick={() => onSelectDatabase(db.id)}
                  >
                    {selectedDatabase === db.id ? '✓ Active' : 'Select'}
                  </button>
                  {db.id !== 'default' && (
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteDatabase(db.id)}
                      title="Delete Database"
                    >
                      Delete
                    </button>
                  )}
                </div>
                {selectedDatabase === db.id && (
                  <div className="active-indicator">
                    <span className="indicator-dot"></span>
                    Currently Active
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default DatabaseManager;

