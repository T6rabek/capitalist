import React from 'react';

function ManagementCard({ startup, onEdit, onRemove }) {
  return (
    <div className="management-card">
      <div className="card-main-info">
        <h3 className="card-title">{startup.name}</h3>
        <p className="card-subtitle">Founder: {startup.founder}</p>
      </div>
      <div className="card-status-section">
        <span className={`status-tag status-${startup.status.toLowerCase()}`}>
          {startup.status}
        </span>
      </div>
      <div className="card-actions">
        <button className="btn-edit" onClick={() => onEdit(startup.id)}>
          Edit
        </button>
        <button className="btn-remove" onClick={() => onRemove(startup.id)}>
          Remove
        </button>
      </div>
    </div>
  );
}

export default ManagementCard;
