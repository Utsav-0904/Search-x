import React from 'react';
import { FaFolder, FaTimes, FaTrash } from 'react-icons/fa';
const ManageEntriesModal = ({ 
  showModal, 
  managedEntries, 
  onRemoveEntry, 
  onCloseModal 
}) => {
  if (!showModal) return null;
  return (
    <div className="modal-overlay" onClick={onCloseModal}>
      <div className="modal-content manage-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3><FaFolder /> Manage Database Entries</h3>
          <button className="modal-close" onClick={onCloseModal}><FaTimes /></button>
        </div>
        <div className="modal-body">
          <p>Total entries: <strong>{managedEntries.length}</strong></p>
          <div className="entries-list">
            {managedEntries.map((entry, index) => (
              <div key={index} className="entry-item">
                <span className="entry-text">{entry}</span>
                <button 
                  className="remove-btn"
                  onClick={() => onRemoveEntry(entry)}
                  title="Remove entry"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
          {managedEntries.length === 0 && (
            <div className="no-entries">
              No entries to manage.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default ManageEntriesModal;

