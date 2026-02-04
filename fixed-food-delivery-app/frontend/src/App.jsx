import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './components/Login';
import CustomerDashboard from './components/CustomerDashboard';
import OwnerDashboard from './components/OwnerDashboard';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (token && role) {
      setIsAuthenticated(true);
      setUserRole(role);
    }
  }, []);

  const handleLogin = (role) => {
    setIsAuthenticated(true);
    setUserRole(role);
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsAuthenticated(false);
    setUserRole(null);
  };

  return (
    <div className="app-container">
      {!isAuthenticated ? (
        <Login onLogin={handleLogin} />
      ) : userRole === 'CUSTOMER' ? (
        <CustomerDashboard onLogout={handleLogout} />
      ) : (
        <OwnerDashboard onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
