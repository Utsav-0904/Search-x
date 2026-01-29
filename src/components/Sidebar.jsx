import React, { useState } from 'react';
import { FaSearch, FaEdit, FaDatabase, FaBolt } from 'react-icons/fa';
import './Sidebar.css';
const Sidebar = ({
  currentPage,
  onPageChange,
  selectedDatabase,
  databases,
  onDatabaseSelect,
  onCreateDatabase,
  onDeleteDatabase,
  isCollapsed,
  onToggleCollapse
}) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newDbName, setNewDbName] = useState('');
  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (newDbName.trim()) {
      onCreateDatabase(newDbName.trim());
      setNewDbName('');
      setShowCreateForm(false);
    }
  };
  const menuItems = [
    {
      id: 'search',
      name: 'Search Engine',
      icon: <FaSearch />,
      description: 'Search your data'
    },
    {
      id: 'data-entry',
      name: 'Data Entry',
      icon: <FaEdit />,
      description: 'Add new entries'
    },
    {
      id: 'databases',
      name: 'Database Manager',
      icon: <FaDatabase />,
      description: 'Manage databases'
    }
  ];
  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {}
      <div className="sidebar-header">
        <button 
          className="collapse-btn"
          onClick={onToggleCollapse}
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          <span className={`collapse-icon ${isCollapsed ? 'collapsed' : ''}`}>
            ≡
          </span>
        </button>
        {!isCollapsed && (
          <>
            <div className="logo">
              <div className="logo-icon"><FaBolt /></div>
              <h1 className="logo-text">SearchX</h1>
            </div>
            <div className="tagline">Trie Search Engine</div>
          </>
        )}
      </div>
      {}
      <nav className="sidebar-nav">
        <div className="nav-section">
          {!isCollapsed && <h3 className="nav-title">Navigation</h3>}
          <ul className="nav-list">
            {menuItems.map(item => (
              <li key={item.id} className="nav-item">
                <button
                  className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                  onClick={() => onPageChange(item.id)}
                  title={isCollapsed ? item.name : ''}
                >
                  <span className="nav-icon">{item.icon}</span>
                  {!isCollapsed && (
                    <div className="nav-content">
                      <span className="nav-name">{item.name}</span>
                      <span className="nav-desc">{item.description}</span>
                    </div>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
        {}
        {!isCollapsed && (
          <div className="nav-section">
            <div className="section-header">
              <h3 className="nav-title">Databases</h3>
              <button
                className="create-db-btn"
                onClick={() => setShowCreateForm(!showCreateForm)}
                title="Create New Database"
              >
                +
              </button>
            </div>
            {}
            {showCreateForm && (
              <form className="create-db-form" onSubmit={handleCreateSubmit}>
                <input
                  type="text"
                  value={newDbName}
                  onChange={(e) => setNewDbName(e.target.value)}
                  placeholder="Database name..."
                  className="create-db-input"
                  autoFocus
                />
                <div className="create-db-actions">
                  <button type="submit" className="create-db-submit">
                    Create
                  </button>
                  <button 
                    type="button" 
                    className="create-db-cancel"
                    onClick={() => {
                      setShowCreateForm(false);
                      setNewDbName('');
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
            {}
            <ul className="database-list">
              {databases.map(db => (
                <li key={db.id} className="database-item">
                  <button
                    className={`database-link ${selectedDatabase === db.id ? 'active' : ''}`}
                    onClick={() => onDatabaseSelect(db.id)}
                  >
                    <div className="database-info">
                      <span className="database-name">{db.name}</span>
                      <span className="database-date">
                        {new Date(db.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    {db.id !== 'default' && (
                      <button
                        className="delete-db-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteDatabase(db.id);
                        }}
                        title="Delete Database"
                      >
                        ×
                      </button>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
      {}
      {!isCollapsed && (
        <div className="sidebar-footer">
          <div className="current-db">
            <span className="current-db-label">Active:</span>
            <span className="current-db-name">
              {databases.find(db => db.id === selectedDatabase)?.name || 'Unknown'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
export default Sidebar;

