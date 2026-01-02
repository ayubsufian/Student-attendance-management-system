import React from 'react';

/**
 * Dashboard Component
 * CI-ID: CI-002
 * Description: Main dashboard with navigation to attendance and logout
 * Version: 1.0
 * Feature Branch: feature-dashboard
 */
function Dashboard({ user, onMarkAttendance, onLogout }) {
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '50px auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2>Dashboard</h2>
        <button
          onClick={onLogout}
          style={{ padding: '8px 15px', backgroundColor: '#f44336', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>
      <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '5px' }}>
        <p>Welcome, <strong>{user}</strong>!</p>
        {/* Feature: Dashboard navigation implemented */}
        <button
          onClick={onMarkAttendance}
          style={{ 
            width: '100%', 
            padding: '15px', 
            backgroundColor: '#2196F3', 
            color: 'white', 
            border: 'none', 
            cursor: 'pointer',
            fontSize: '16px',
            marginTop: '20px'
          }}
        >
          Mark Attendance
        </button>
      </div>
    </div>
  );
}

export default Dashboard;

