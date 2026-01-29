import React, { useState } from 'react';
import Sidebar from './Sidebar.jsx';
import SearchPage from './SearchPage.jsx';
import DataEntryPage from './DataEntryPage.jsx';
import DatabaseManager from './DatabaseManager.jsx';
import './Layout.css';
const Layout = () => {
  const [currentPage, setCurrentPage] = useState('search');
  const [selectedDatabase, setSelectedDatabase] = useState('default');
  const [databases, setDatabases] = useState([
    { id: 'default', name: 'Default Database', createdAt: new Date().toISOString() }
  ]);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };
  const handleDatabaseSelect = (databaseId) => {
    setSelectedDatabase(databaseId);
  };
  const handleCreateDatabase = (name) => {
    const newDb = {
      id: Date.now().toString(),
      name,
      createdAt: new Date().toISOString()
    };
    setDatabases(prev => [...prev, newDb]);
    setSelectedDatabase(newDb.id);
  };
  const handleDeleteDatabase = (databaseId) => {
    if (databaseId === 'default') return; // Can't delete default
    try {
      const storageKey = `searchEngine_db_${databaseId}`;
      localStorage.removeItem(storageKey);
    } catch (error) {
      console.error('Error clearing database data:', error);
    }
    setDatabases(prev => prev.filter(db => db.id !== databaseId));
    if (selectedDatabase === databaseId) {
      setSelectedDatabase('default');
    }
  };
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'search':
        return (
          <SearchPage 
            selectedDatabase={selectedDatabase}
            databases={databases}
            onDatabaseSelect={handleDatabaseSelect}
          />
        );
      case 'data-entry':
        return (
          <DataEntryPage 
            selectedDatabase={selectedDatabase}
            databases={databases}
            onDatabaseSelect={handleDatabaseSelect}
          />
        );
      case 'databases':
        return (
          <DatabaseManager 
            databases={databases}
            selectedDatabase={selectedDatabase}
            onCreateDatabase={handleCreateDatabase}
            onDeleteDatabase={handleDeleteDatabase}
            onSelectDatabase={handleDatabaseSelect}
          />
        );
      default:
        return (
          <SearchPage 
            selectedDatabase={selectedDatabase}
            databases={databases}
          />
        );
    }
  };
  return (
    <div className="app-layout">
      <Sidebar
        currentPage={currentPage}
        onPageChange={handlePageChange}
        selectedDatabase={selectedDatabase}
        databases={databases}
        onDatabaseSelect={handleDatabaseSelect}
        onCreateDatabase={handleCreateDatabase}
        onDeleteDatabase={handleDeleteDatabase}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={toggleSidebar}
      />
      <main className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="page-container">
          {renderCurrentPage()}
        </div>
      </main>
      {}
      <div className="bg-effects">
        <div className="grid-overlay"></div>
        <div className="floating-particles"></div>
      </div>
    </div>
  );
};
export default Layout;

