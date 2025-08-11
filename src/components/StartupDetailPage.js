import React, { useState, useEffect } from 'react';
import * as api from '../api';

function StartupDetailPage({ startupId, onBack }) {
  const [startup, setStartup] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .getStartupDetails(startupId)
      .then(data => {
        setStartup(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
      });
  }, [startupId]);

  if (isLoading) {
    return <div className="loader">Loading startup details...</div>;
  }

  if (!startup) {
    return (
      <div className="detail-container">
        <h2 className="section-title">Startup Not Found</h2>
        <p>Could not retrieve details for this startup.</p>
        <button onClick={onBack} className="btn btn-secondary">
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <header className="detail-header">
        <h1 className="detail-title">{startup.name}</h1>
        <div className="card-footer">
          <span className="card-tag">{startup.industry}</span>
          <span className="card-tag">{startup.stage}</span>
        </div>
      </header>

      <div className="detail-section">
        <h2 className="section-title">About the Company</h2>
        <p>{startup.description}</p>
      </div>

      <div className="detail-section">
        <h2 className="section-title">Founder Information</h2>
        <p>
          <strong>Name:</strong> {startup.founder}
        </p>
        <p>
          <strong>Contact:</strong>{' '}
          <a href={`mailto:${startup.founderContact}`}>
            {startup.founderContact}
          </a>
        </p>
      </div>

      <div className="detail-section">
        <h2 className="section-title">Documents</h2>
        <div className="document-links">
          <a
            href={startup.pitchDeckUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            View Pitch Deck
          </a>
          <a
            href={startup.financialsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            View Financials
          </a>
        </div>
      </div>

      <footer className="detail-footer">
        <button onClick={onBack} className="btn btn-link">
          &larr; Back to Dashboard
        </button>
      </footer>
    </div>
  );
}

export default StartupDetailPage;
