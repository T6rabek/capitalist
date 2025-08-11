import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';
import * as api from '../api';

function FounderRegisterPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    startupName: '',
    startupInfo: '',
  });
  const [status, setStatus] = useState('idle');
  const { showToast } = useToast();

  const handleChange = e => {
    const { id, value } = e.target;
    setFormData(prevData => ({ ...prevData, [id]: value }));
  };

  const handleSubmit = async event => {
    event.preventDefault();
    setStatus('submitting');

    try {
      // The fix is here: We are now sending the exact field names the backend requires.
      const apiPayload = {
        full_name: formData.fullName,
        email: formData.email,
        password: formData.password,
        startup_name: formData.startupName,
        startup_info: formData.startupInfo,
      };

      await api.registerFounder(apiPayload);
      setStatus('success');
    } catch (err) {
      console.error('Error submitting registration:', err);
      showToast(err.message || 'Registration failed.', 'error');
      setStatus('idle');
    }
  };

  if (status === 'success') {
    return (
      <div className="register-container">
        <h2 className="login-title">✅ Registration Submitted!</h2>
        <p className="subtitle">
          Your profile is now pending review by our admin team. We'll notify you
          upon approval.
        </p>
        <button
          onClick={() => onNavigate('login', 'Founder')}
          className="btn btn-primary"
        >
          Proceed to Login
        </button>
      </div>
    );
  }

  return (
    <div className="register-container">
      <h2 className="login-title">Create Founder Account</h2>
      <p className="subtitle">Tell us about you and your vision.</p>
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            id="fullName"
            className="form-input"
            value={formData.fullName}
            onChange={handleChange}
            disabled={status === 'submitting'}
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            className="form-input"
            value={formData.email}
            onChange={handleChange}
            disabled={status === 'submitting'}
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            className="form-input"
            value={formData.password}
            onChange={handleChange}
            disabled={status === 'submitting'}
          />
        </div>
        <div className="form-group">
          <label htmlFor="startupName">Startup Name</label>
          <input
            type="text"
            id="startupName"
            className="form-input"
            value={formData.startupName}
            onChange={handleChange}
            disabled={status === 'submitting'}
          />
        </div>
        <div className="form-group">
          <label htmlFor="startupInfo">Startup Info</label>
          <textarea
            id="startupInfo"
            className="form-input"
            rows="4"
            value={formData.startupInfo}
            onChange={handleChange}
            disabled={status === 'submitting'}
          ></textarea>
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>
      <button
        onClick={() => onNavigate('login', 'Founder')}
        className="btn btn-link"
        disabled={status === 'submitting'}
      >
        &larr; Back to Login
      </button>
    </div>
  );
}

export default FounderRegisterPage;
