import React from 'react';
import './LoadingIndicator.css';
const LoadingIndicator = ({ isLoading, searchMode }) => {
  if (!isLoading) return null;
  const getLoadingMessage = () => {
    switch (searchMode) {
      case 'autocomplete':
        return 'Finding suggestions...';
      case 'exact':
        return 'Searching...';
      case 'fuzzy':
        return 'Finding similar matches...';
      default:
        return 'Loading...';
    }
  };
  return (
    <div className="loading-indicator">
      <div className="loading-spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
      </div>
      <span className="loading-text">{getLoadingMessage()}</span>
    </div>
  );
};
export default LoadingIndicator;

