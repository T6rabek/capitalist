// I'm assuming your context file is at this path, change it if needed.
import { ToastProvider } from './context/ToastContext'; // <-- STEP 1: IMPORT THE PROVIDER

import React, { useState } from 'react'; // Removed useEffect as it wasn't used
import './App.css';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import FounderRegisterPage from './components/FounderRegisterPage';
import InvestorRequestPage from './components/InvestorRequestPage';
import DashboardPage from './components/DashboardPage';
import AdminDashboard from './components/AdminDashboard';
import StartupDetailPage from './components/StartupDetailPage';

function App() {
  // State management remains the same, it's solid.
  const [page, setPage] = useState('landing');
  const [role, setRole] = useState('');
  const [theme, setTheme] = useState('dark');
  const [auth, setAuth] = useState(null);
  const [selectedStartupId, setSelectedStartupId] = useState(null);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  const handleLoginSuccess = authData => {
    setAuth(authData);
    // After login, navigate to the correct dashboard
    if (authData.role === 'admin') {
      navigate('admin-dashboard');
    } else {
      navigate('dashboard');
    }
  };

  const handleLogout = () => {
    setAuth(null);
    navigate('landing');
  };

  const handleSelectStartup = id => {
    setSelectedStartupId(id);
    navigate('startup-detail');
  };

  const navigate = (pageName, userRole = '') => {
    setPage(pageName);
    if (userRole) {
      setRole(userRole);
    }
    if (pageName !== 'landing') {
      document.body.removeAttribute('data-theme');
    }
  };

  // Main rendering logic
  if (page === 'landing') {
    return <LandingPage onNavigate={navigate} />;
  }

  // For ALL OTHER pages, we wrap them in the provider and the main-app container.
  // This gives them access to toasts and the scoped theme.
  const renderAppPages = () => {
    if (auth) {
      // Authenticated user pages
      if (page === 'startup-detail' && selectedStartupId) {
        return (
          <StartupDetailPage
            startupId={selectedStartupId}
            onBack={() =>
              navigate(auth.role === 'admin' ? 'admin-dashboard' : 'dashboard')
            }
            user={auth}
          />
        );
      }
      if (auth.role === 'admin') {
        // Check if the page should be the admin dashboard
        if (page === 'admin-dashboard') {
          return (
            <AdminDashboard
              user={auth}
              onLogout={handleLogout}
              onSelectStartup={handleSelectStartup}
            />
          );
        }
      } else {
        // Regular user dashboard
        if (page === 'dashboard') {
          return (
            <DashboardPage
              user={auth}
              onLogout={handleLogout}
              onSelectStartup={handleSelectStartup}
            />
          );
        }
      }
      // If auth exists but page is wrong (e.g., trying to access /login), default to their dashboard
      navigate(auth.role === 'admin' ? 'admin-dashboard' : 'dashboard');
      return null;
    }

    // Unauthenticated app pages
    switch (page) {
      case 'login':
        return (
          <LoginPage
            role={role}
            onNavigate={navigate}
            onLoginSuccess={handleLoginSuccess}
          />
        );
      case 'founder-register':
        return <FounderRegisterPage onNavigate={navigate} />;
      case 'investor-request':
        return <InvestorRequestPage onNavigate={navigate} />;
      // Fallback for any weird state
      default:
        // Calling navigate() inside render is a side-effect and can cause bugs.
        // It's safer to just render the default page for an unauthenticated user.
        return (
          <LoginPage
            role="founder" // a safe default
            onNavigate={navigate}
            onLoginSuccess={handleLoginSuccess}
          />
        );
    }
  };

  return (
    // STEP 2: WRAP THE MAIN APP WITH THE PROVIDER
    <ToastProvider>
      <div className={`main-app ${theme}`}>
        <div className="App">
          <button onClick={toggleTheme} className="theme-toggle-btn">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          {renderAppPages()}
        </div>
      </div>
    </ToastProvider>
  );
}

export default App;
