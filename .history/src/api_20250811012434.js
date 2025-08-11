import { getToken, removeToken } from './auth';

const API_BASE_URL = 'http://31.207.75.161:8000';

const request = async (endpoint, method = 'GET', body = null) => {
  const headers = {
    'Content-Type': 'application/json',
  };
  const token = getToken();

  let url = `${API_BASE_URL}${endpoint}`;
  // The fix is here: The backend requires the token as a query parameter for GET and PUT requests.
  if (token && (method === 'GET' || method === 'PUT')) {
    url += `?access_token=${token}`;
  } else if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    method,
    headers,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(url, config);

  if (response.status === 401) {
    removeToken();
    // Only redirect if this is not a login request
    if (!endpoint.includes('/api/auth/login')) {
      window.location.href = '/';
    }
    // For login requests, handle the error response
    let errorMessage = 'Invalid email or password';
    try {
      const errorBody = await response.json();
      errorMessage = errorBody.detail || errorMessage;
    } catch (parseError) {
      try {
        const errorText = await response.text();
        errorMessage = errorText || errorMessage;
      } catch (textError) {
        // Use default error message
      }
    }
    throw new Error(errorMessage);
  }

  if (!response.ok) {
    let errorData;
    try {
      errorData = await response.json();
    } catch {
      throw new Error('An API error occurred');
    }
    // Handle FastAPI validation error format and generic detail
    if (Array.isArray(errorData.detail) && errorData.detail[0]?.msg) {
      throw new Error(errorData.detail.map(e => e.msg).join(', '));
    }
    throw new Error(errorData.detail || 'An API error occurred');
  }

  return response.json();
};

// Auth
export const login = credentials =>
  request('/api/auth/login', 'POST', credentials);
export const registerFounder = data =>
  request('/api/auth/founder/register', 'POST', data);
export const requestInvestorAccess = data =>
  request('/api/auth/investor/request', 'POST', data);

// Investor
export const getApprovedStartups = () => request('/api/investor/startups');
export const getStartupDetails = id => request(`/api/investor/startups/${id}`);
export const toggleBookmark = id =>
  request(`/api/investor/startups/${id}/bookmark`, 'POST');

// Founder
export const getFounderProfile = () => request('/api/founder/profile', 'GET');
export const updateFounderProfile = data =>
  request('/api/founder/profile', 'PUT', data);
export const uploadDocument = (file, docType) => {
  const formData = new FormData();
  formData.append('file', file);
  // The fix is here: The backend expects 'fileType', not 'file_type'.
  formData.append('fileType', docType);

  const token = getToken();
  const url = `${API_BASE_URL}/api/founder/profile/upload?access_token=${token}`;

  return fetch(url, {
    method: 'POST',
    body: formData,
  }).then(res => {
    if (!res.ok) throw new Error('File upload failed');
    return res.json();
  });
};

// Admin
export const getPendingRequests = () => request('/api/admin/pending');
export const getAllStartups = () => request('/api/admin/startups');
export const performAdminAction = (action, type, id) =>
  request('/api/admin/actions', 'POST', { action, type, id });
export const removeStartup = id =>
  request(`/api/admin/startups/${id}`, 'DELETE');
