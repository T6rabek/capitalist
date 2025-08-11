import React, { useState, useEffect } from 'react';
import { useToast } from '../context/ToastContext';
import * as api from '../api';

function EditStartupModal({ profile, onSave, onClose }) {
  const [formData, setFormData] = useState({
    startup_name: '',
    startup_info: '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (profile) {
      // The fix is here: We are now reading the correct snake_case properties
      setFormData({
        startup_name: profile.startup_name || '',
        startup_info: profile.startup_info || '',
      });
    }
  }, [profile]);

  const handleChange = e => {
    const { id, value } = e.target;
    setFormData(prevData => ({ ...prevData, [id]: value }));
  };

  const handleSave = async e => {
    e.preventDefault();
    setIsSaving(true);

    try {
      await api.updateFounderProfile(formData);
      showToast('Profile updated successfully!', 'success');
      onSave(); // This tells the dashboard to refresh its data
    } catch (err) {
      console.error('Failed to save profile', err);
      showToast(err.message || 'Could not save changes.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2 className="login-title">Edit Startup Details</h2>
        <form className="login-form" onSubmit={handleSave}>
          <div className="form-group">
            <label htmlFor="startup_name">Startup Name</label>
            <input
              type="text"
              id="startup_name"
              className="form-input"
              value={formData.startup_name}
              onChange={handleChange}
              disabled={isSaving}
            />
          </div>
          <div className="form-group">
            <label htmlFor="startup_info">Startup Info</label>
            <textarea
              id="startup_info"
              className="form-input"
              rows="6"
              value={formData.startup_info}
              onChange={handleChange}
              disabled={isSaving}
            ></textarea>
          </div>
          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditStartupModal;
