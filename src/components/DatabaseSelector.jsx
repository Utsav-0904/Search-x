import React, { useState, useRef, useEffect } from 'react';
import { FaDatabase, FaChevronDown, FaCheck } from 'react-icons/fa';
import './DatabaseSelector.css';
const DatabaseSelector = ({ 
  selectedDatabase, 
  databases, 
  onDatabaseSelect, 
  label = "Database",
  showIcon = true 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const currentDb = databases.find(db => db.id === selectedDatabase);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const handleSelect = (dbId) => {
    onDatabaseSelect(dbId);
    setIsOpen(false);
  };
  return (
    <div className="database-selector" ref={dropdownRef}>
      <div className={`custom-select ${isOpen ? 'open' : ''}`}>
        <div 
          className="select-trigger"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="trigger-content">
            <FaDatabase className="selector-icon" />
            <span className="selected-value">
              {currentDb?.name || 'Select Database'}
            </span>
          </div>
          <FaChevronDown className="dropdown-arrow" />
        </div>
        <div className="select-dropdown">
          {databases.map(db => (
            <div
              key={db.id}
              className={`select-option ${db.id === selectedDatabase ? 'selected' : ''}`}
              onClick={() => handleSelect(db.id)}
            >
              <span className="option-text">
                {db.name} {db.id === 'default' ? '(Default)' : ''}
              </span>
              {db.id === selectedDatabase && <FaCheck className="check-icon" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default DatabaseSelector;

