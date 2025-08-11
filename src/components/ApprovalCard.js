import React from 'react';

function ApprovalCard({ request, type, onApprove, onReject }) {
  const isFounder = type === 'founder';

  return (
    <div className="approval-card">
      <div className="card-main-info">
        <h3 className="card-title">{request.name}</h3>
        <p className="card-subtitle">
          {isFounder
            ? `Startup: ${request.startupName}`
            : `Interests: ${request.interests}`}
        </p>
      </div>
      <div className="card-actions">
        <button
          className="btn-approve"
          onClick={() => onApprove(request.id, type)}
        >
          Approve
        </button>
        <button
          className="btn-reject"
          onClick={() => onReject(request.id, type)}
        >
          Reject
        </button>
      </div>
    </div>
  );
}

export default ApprovalCard;
