import React, { useState } from 'react';

/**
 * Attendance Component
 * CI-ID: CI-003
 * Description: Form to mark student attendance (Present/Absent)
 * Version: 1.0
 * Feature Branch: feature-attendance
 */
function Attendance({ onBack }) {
  const [studentName, setStudentName] = useState('');
  const [isPresent, setIsPresent] = useState(true);
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!studentName.trim()) {
      setMessage('Please enter a student name');
      return;
    }

    // Simulate saving to JSON (console log for SCM demonstration)
    // Feature: Attendance marking functionality implemented
    const attendanceRecord = {
      studentName: studentName,
      status: isPresent ? 'Present' : 'Absent',
      date: new Date().toISOString().split('T')[0],
      timestamp: new Date().toISOString()
    };

    console.log('Attendance Record:', attendanceRecord);
    setMessage(`Attendance marked: ${studentName} - ${attendanceRecord.status}`);
    
    // Reset form after 2 seconds
    setTimeout(() => {
      setStudentName('');
      setIsPresent(true);
      setMessage('');
    }, 2000);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '50px auto' }}>
      <h2>Mark Attendance</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label>Student Name:</label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            placeholder="Enter student name"
          />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={isPresent}
              onChange={(e) => setIsPresent(e.target.checked)}
              style={{ marginRight: '10px', width: '20px', height: '20px' }}
            />
            Present
          </label>
          <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
            Uncheck for Absent
          </p>
        </div>
        {message && (
          <div style={{ 
            padding: '10px', 
            marginBottom: '15px', 
            backgroundColor: message.includes('marked') ? '#d4edda' : '#f8d7da',
            color: message.includes('marked') ? '#155724' : '#721c24',
            borderRadius: '4px'
          }}>
            {message}
          </div>
        )}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="submit"
            style={{ 
              flex: 1, 
              padding: '10px', 
              backgroundColor: '#4CAF50', 
              color: 'white', 
              border: 'none', 
              cursor: 'pointer' 
            }}
          >
            Save Attendance
          </button>
          <button
            type="button"
            onClick={onBack}
            style={{ 
              flex: 1, 
              padding: '10px', 
              backgroundColor: '#757575', 
              color: 'white', 
              border: 'none', 
              cursor: 'pointer' 
            }}
          >
            Back to Dashboard
          </button>
        </div>
      </form>
    </div>
  );
}

export default Attendance;

