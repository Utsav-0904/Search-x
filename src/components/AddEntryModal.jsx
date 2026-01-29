import React from 'react';
import { FaPlus, FaTimes, FaLightbulb } from 'react-icons/fa';
const AddEntryModal = ({ 
  showModal, 
  newEntry, 
  onEntryChange, 
  onAddEntry, 
  onCloseModal, 
  onKeyDown, 
  addSuccess 
}) => {
  if (!showModal) return null;
  return (
    <div className="modal-overlay" onClick={onCloseModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Add New Search Entry</h3>
          <button className="modal-close" onClick={onCloseModal}><FaTimes /></button>
        </div>
        {addSuccess ? (
          <div className="success-message">
            <div className="success-icon">Success</div>
            <h4>Entry Added Successfully!</h4>
            <p>"{newEntry}" has been added to the search database.</p>
          </div>
        ) : (
          <div className="modal-body">
            <p>Add a new term to the search database. It will be available for autocomplete, exact search, and fuzzy search.</p>
            <div className="input-group">
              <label htmlFor="newEntry">New Search Term:</label>
              <input
                id="newEntry"
                type="text"
                value={newEntry}
                onChange={(e) => onEntryChange(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="e.g., machine learning, web development, etc."
                className="modal-input"
                autoFocus
              />
            </div>
            <div className="modal-actions">
              <button 
                onClick={onCloseModal}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button 
                onClick={onAddEntry}
                className="btn-primary"
                disabled={newEntry.trim().length < 2}
              >
                Add Entry
              </button>
            </div>
            <div className="modal-tips">
              <h5><FaLightbulb /> Tips:</h5>
              <ul>
                <li>Use descriptive terms (e.g., "artificial intelligence" instead of "AI")</li>
                <li>Avoid duplicates - the system will check automatically</li>
                <li>Press Enter to add, Escape to cancel</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default AddEntryModal;

