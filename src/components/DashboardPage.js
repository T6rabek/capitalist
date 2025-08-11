import React, { useState, useEffect, useMemo, useCallback } from 'react';
import * as api from '../api';
import { useToast } from '../context/ToastContext';
import StartupCard from './StartupCard';
import EditStartupModal from './EditStartupModal';
import UploadModal from './UploadModal';

function DashboardPage({ user, onLogout, onSelectStartup }) {
  const [startups, setStartups] = useState([]);
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    industry: 'all',
    stage: 'all',
    bookmarked: false,
  });
  const { showToast } = useToast();
  const isFounder = user.role === 'founder';

  const fetchFounderProfile = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await api.getFounderProfile();
      setProfile(data);
    } catch (err) {
      console.error('Failed to fetch founder profile', err);
      showToast(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  const fetchInvestorData = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await api.getApprovedStartups();
      setStartups(data);
    } catch (err) {
      console.error('Failed to fetch startups', err);
      showToast(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (isFounder) {
      fetchFounderProfile();
    } else {
      fetchInvestorData();
    }
  }, [isFounder, fetchFounderProfile, fetchInvestorData]);

  const handleSaveProfile = async updatedData => {
    try {
      await api.updateFounderProfile(updatedData);
      showToast('Profile updated successfully!', 'success');
      setIsEditModalOpen(false);
      fetchFounderProfile();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleUpload = async (file, docType) => {
    try {
      await api.uploadDocument(file, docType);
      showToast('Document uploaded successfully!', 'success');
      setIsUploadModalOpen(false);
      fetchFounderProfile();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleBookmarkToggle = async startupId => {
    try {
      await api.toggleBookmark(startupId);
      setStartups(prev =>
        prev.map(s =>
          s.id === startupId ? { ...s, isBookmarked: !s.isBookmarked } : s
        )
      );
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleFilterChange = e => {
    const { name, value, type, checked } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const filteredStartups = useMemo(() => {
    return startups.filter(s => {
      const industryMatch =
        filters.industry === 'all' || s.industry === filters.industry;
      const stageMatch = filters.stage === 'all' || s.stage === filters.stage;
      const bookmarkedMatch = !filters.bookmarked || s.isBookmarked;
      return industryMatch && stageMatch && bookmarkedMatch;
    });
  }, [startups, filters]);

  const uniqueIndustries = useMemo(
    () => [...new Set(startups.map(s => s.industry))],
    [startups]
  );
  const uniqueStages = useMemo(
    () => [...new Set(startups.map(s => s.stage))],
    [startups]
  );

  const renderInvestorDashboard = () => {
    if (isLoading)
      return <p className="loader-text">Loading opportunities...</p>;
    return (
      <>
        <div className="filter-bar">
          <div className="form-group">
            <label htmlFor="industry">Industry</label>
            <select
              name="industry"
              id="industry"
              className="form-input"
              value={filters.industry}
              onChange={handleFilterChange}
            >
              <option value="all">All Industries</option>
              {uniqueIndustries.map(i => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="stage">Stage</label>
            <select
              name="stage"
              id="stage"
              className="form-input"
              value={filters.stage}
              onChange={handleFilterChange}
            >
              <option value="all">All Stages</option>
              {uniqueStages.map(s => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="checkbox-group">
            <input
              type="checkbox"
              name="bookmarked"
              id="bookmarked"
              checked={filters.bookmarked}
              onChange={handleFilterChange}
            />
            <label htmlFor="bookmarked">Show Bookmarked Only</label>
          </div>
        </div>
        <div className="startup-list">
          {filteredStartups.length > 0 ? (
            filteredStartups.map(startup => (
              <StartupCard
                key={startup.id}
                startup={startup}
                onClick={() => onSelectStartup(startup.id)}
                onBookmark={handleBookmarkToggle}
                isBookmarked={startup.isBookmarked}
              />
            ))
          ) : (
            <p>No startups match your criteria.</p>
          )}
        </div>
      </>
    );
  };

  const renderFounderDashboard = () => {
    if (isLoading)
      return <p className="loader-text">Loading your profile...</p>;
    if (!profile) return <p>Could not load your profile.</p>;

    const status = profile.approval_status || 'Pending';
    const isEditable = status === 'Pending';

    return (
      <div className="founder-profile">
        <div className="profile-section">
          <div className="section-header">
            <h2 className="section-title">
              Your Startup: {profile.startup_name}
            </h2>
            <span className={`status-tag status-${status.toLowerCase()}`}>
              {status}
            </span>
          </div>
          <p className="profile-description">{profile.startup_info}</p>
        </div>
        <div className="profile-section">
          <h2 className="section-title">Documents</h2>
          <div className="document-status">
            <p>
              Pitch Deck:{' '}
              {profile.pitch_deck_url ? (
                <a
                  href={`http://31.207.75.161:8000${profile.pitch_deck_url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="status-uploaded"
                >
                  View Uploaded File
                </a>
              ) : (
                <span className="status-missing">Not Uploaded</span>
              )}
            </p>
            <p>
              Financials:{' '}
              {profile.financials_url ? (
                <a
                  href={`http://31.207.75.161:8000${profile.financials_url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="status-uploaded"
                >
                  View Uploaded File
                </a>
              ) : (
                <span className="status-missing">Not Uploaded</span>
              )}
            </p>
          </div>
        </div>
        <div className="profile-actions">
          <button
            className="btn btn-primary"
            onClick={() => setIsEditModalOpen(true)}
            disabled={!isEditable}
          >
            Edit Details
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => setIsUploadModalOpen(true)}
            disabled={!isEditable}
          >
            Upload Documents
          </button>
        </div>
        {!isEditable && (
          <p className="edit-notice">
            Your profile is locked. Contact an admin to make changes.
          </p>
        )}
        <div className="profile-section">
          <h2 className="section-title">
            Profile Views ({profile.views?.length || 0})
          </h2>
          <div className="view-list">
            {profile.views && profile.views.length > 0 ? (
              profile.views.map(view => (
                <div key={view.viewedAt} className="view-item">
                  <span>{view.investorName}</span>
                  <span>{new Date(view.viewedAt).toLocaleDateString()}</span>
                </div>
              ))
            ) : (
              <p>No views yet.</p>
            )}
          </div>
        </div>
        {/* The fix is here: We are now passing the correct functions. */}
        {isEditModalOpen && (
          <EditStartupModal
            profile={profile}
            onSave={handleSaveProfile}
            onClose={() => setIsEditModalOpen(false)}
          />
        )}
        {isUploadModalOpen && (
          <UploadModal
            onUpload={handleUpload}
            onClose={() => setIsUploadModalOpen(false)}
          />
        )}
      </div>
    );
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="subtitle">
          Welcome back, {isFounder ? 'Founder' : 'Investor'}!
        </p>
      </header>
      <main className="dashboard-content">
        {isFounder ? renderFounderDashboard() : renderInvestorDashboard()}
      </main>
      <footer className="dashboard-footer">
        <button onClick={onLogout} className="btn btn-secondary">
          Logout
        </button>
      </footer>
    </div>
  );
}

export default DashboardPage;
