import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';
import * as api from '../api';

function InvestorRequestPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    fullName: '',
    contactInfo: '',
    investmentInterests: '',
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
        contact_info: formData.contactInfo,
        investment_interests: formData.investmentInterests,
      };

      await api.requestInvestorAccess(apiPayload);
      setStatus('success');
    } catch (err) {
      console.error('Error submitting request:', err);
      showToast(err.message || 'Request failed.', 'error');
      setStatus('idle');
    }
  };

  if (status === 'success') {
    return (
      <div className="register-container">
        <h2 className="login-title">✅ Request Sent!</h2>
        <p className="subtitle">
          Thank you. The admin team will review your request and be in touch
          shortly.
        </p>
        <button
          onClick={() => onNavigate('landing')}
          className="btn btn-primary"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="register-container">
      <h2 className="login-title">Request Investor Access</h2>
      <p className="subtitle">
        Join our exclusive network of approved investors.
      </p>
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
          <label htmlFor="contactInfo">Contact Email or Phone</label>
          <input
            type="text"
            id="contactInfo"
            className="form-input"
            value={formData.contactInfo}
            onChange={handleChange}
            disabled={status === 'submitting'}
          />
        </div>
        <div className="form-group">
          <label htmlFor="investmentInterests">Investment Interests</label>
          <textarea
            id="investmentInterests"
            className="form-input"
            rows="4"
            placeholder="e.g., FinTech, SaaS, AI"
            value={formData.investmentInterests}
            onChange={handleChange}
            disabled={status === 'submitting'}
          ></textarea>
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? 'Submitting...' : 'Request Access'}
        </button>
      </form>
      <button
        onClick={() => onNavigate('login', 'Investor')}
        className="btn btn-link"
        disabled={status === 'submitting'}
      >
        &larr; Back to Login
      </button>
    </div>
  );
}

export default InvestorRequestPage;
