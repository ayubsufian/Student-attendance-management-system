import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Attendance from './components/Attendance';

/**
 * Main App Component
 * CI-ID: CI-004
 * Description: Root component with simple routing logic
 * Version: 1.0
 */
function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');

  const handleLogin = (username) => {
    setUser(username);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  const handleMarkAttendance = () => {
    setCurrentPage('attendance');
  };

  const handleBackToDashboard = () => {
    setCurrentPage('dashboard');
  };

  return (
    <div className="App">
      {currentPage === 'login' && <Login onLogin={handleLogin} />}
      {currentPage === 'dashboard' && (
        <Dashboard 
          user={user} 
          onMarkAttendance={handleMarkAttendance}
          onLogout={handleLogout}
        />
      )}
      {currentPage === 'attendance' && (
        <Attendance onBack={handleBackToDashboard} />
      )}
    </div>
  );
}

export default App;

