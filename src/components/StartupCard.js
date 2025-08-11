import React from 'react';

function StartupCard({ startup, onClick, onBookmark, isBookmarked }) {
  const handleBookmarkClick = e => {
    e.stopPropagation(); // Prevents the card's onClick from firing
    onBookmark(startup.id);
  };

  return (
    <div className="startup-card" onClick={onClick}>
      <button
        className={`bookmark-btn ${isBookmarked ? 'active' : ''}`}
        onClick={handleBookmarkClick}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          width="24"
          height="24"
        >
          <path d="M17.5 .917a6.4 6.4 0 00-5.5 3.3A6.4 6.4 0 006.5.917 6.8 6.8 0 000 7.967c0 7.25 9.25 12.325 12 15.083 2.75-2.758 12-7.833 12-15.083a6.8 6.8 0 00-6.5-7.05z" />
        </svg>
      </button>
      <h3 className="card-title">{startup.name}</h3>
      <p className="card-description">{startup.description}</p>
      <div className="card-footer">
        <span className="card-tag">{startup.industry}</span>
        <span className="card-tag">{startup.stage}</span>
      </div>
    </div>
  );
}

export default StartupCard;
