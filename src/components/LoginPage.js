import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';

import * as api from '../api';
import { saveToken } from '../auth';

function LoginPage({ role, onNavigate, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('idle');
  const [loginError, setLoginError] = useState('');
  const { showToast } = useToast();

  const handleSubmit = async event => {
    event.preventDefault();
    setStatus('submitting');
    setLoginError('');

    try {
      const loginData = { email, password };
      const result = await api.login(loginData);
      
      if (result && result.token && result.user && result.user.role) {
        showToast('Login successful!', 'success');
        saveToken(result.token);
        onLoginSuccess({ role: result.user.role, token: result.token });
      } else {
        throw new Error('Invalid login response from server');
      }
    } catch (err) {
      setStatus('idle');
      const errorMessage = err.message || 'Login failed. Please try again.';
      setLoginError(errorMessage);
      showToast(errorMessage, 'error');
    }
  };

  const handleRegisterClick = () => {
    const targetPage =
      role === 'Founder' ? 'founder-register' : 'investor-request';
    onNavigate(targetPage);
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Login as {role}</h2>
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            className="form-input"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            disabled={status === 'submitting'}
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            className="form-input"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            disabled={status === 'submitting'}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary"
        >
          {status === 'submitting' ? 'Logging In...' : 'Login'}
        </button>
      </form>
      {loginError && <div className="error-message">{loginError}</div>}

      <div className="sub-actions">
        <button
          onClick={handleRegisterClick}
          className="btn btn-link"
          disabled={status === 'submitting'}
        >
          {role === 'Founder'
            ? "Don't have an account? Register"
            : 'Request Access'}
        </button>
        <button
          onClick={() => onNavigate('landing')}
          className="btn btn-link"
          disabled={status === 'submitting'}
        >
          &larr; Back to Home
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
