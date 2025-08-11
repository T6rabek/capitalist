import React, { useState, useEffect } from 'react';
import * as api from '../api';
import { useToast } from '../context/ToastContext';
import ApprovalCard from './ApprovalCard';
import ManagementCard from './ManagementCard';

function AdminDashboard({ user, onLogout }) {
  const [requests, setRequests] = useState({ founders: [], investors: [] });
  const [allStartups, setAllStartups] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { showToast } = useToast();

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [pendingData, startupData] = await Promise.all([
        api.getPendingRequests(),
        api.getAllStartups(),
      ]);
      setRequests(pendingData);
      setAllStartups(startupData);
    } catch (err) {
      console.error('Failed to fetch admin data', err);
      showToast(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDecision = async (id, type, decision) => {
    try {
      await api.performAdminAction(decision.toLowerCase(), type, id);
      showToast(`${type} has been ${decision.toLowerCase()}.`, 'success');
      fetchData(); // Refresh all data after an action
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleRemoveStartup = async id => {
    try {
      await api.removeStartup(id);
      showToast('Startup removed successfully.', 'success');
      fetchData(); // Refresh all data
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleEditStartup = id => {
    console.log(`Editing startup with ID: ${id}`);
    alert(`Editing startup: ${id}`);
  };

  const handleApprove = (id, type) => handleDecision(id, type, 'Approved');
  const handleReject = (id, type) => handleDecision(id, type, 'Rejected');

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="dashboard-title">Admin Control Center</h1>
        <p className="subtitle">Manage platform activity.</p>
      </header>

      <main className="dashboard-content">
        {isLoading ? (
          <div className="loader">Loading admin data...</div>
        ) : (
          <>
            <div className="admin-section">
              <h2 className="section-title">
                Pending Founder Applications ({requests.founders.length})
              </h2>
              {requests.founders.length > 0 ? (
                <div className="approval-list">
                  {requests.founders.map(req => (
                    <ApprovalCard
                      key={req.id}
                      request={req}
                      type="founder"
                      onApprove={handleApprove}
                      onReject={handleReject}
                    />
                  ))}
                </div>
              ) : (
                <p>No pending founder applications.</p>
              )}
            </div>

            <div className="admin-section">
              <h2 className="section-title">
                Pending Investor Requests ({requests.investors.length})
              </h2>
              {requests.investors.length > 0 ? (
                <div className="approval-list">
                  {requests.investors.map(req => (
                    <ApprovalCard
                      key={req.id}
                      request={req}
                      type="investor"
                      onApprove={handleApprove}
                      onReject={handleReject}
                    />
                  ))}
                </div>
              ) : (
                <p>No pending investor requests.</p>
              )}
            </div>

            <div className="admin-section">
              <h2 className="section-title">
                Manage Startup Listings ({allStartups.length})
              </h2>
              <div className="approval-list">
                {allStartups.map(startup => (
                  <ManagementCard
                    key={startup.id}
                    startup={startup}
                    onEdit={handleEditStartup}
                    onRemove={handleRemoveStartup}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </main>

      <footer className="dashboard-footer">
        <button onClick={onLogout} className="btn btn-secondary">
          Logout
        </button>
      </footer>
    </div>
  );
}

export default AdminDashboard;
