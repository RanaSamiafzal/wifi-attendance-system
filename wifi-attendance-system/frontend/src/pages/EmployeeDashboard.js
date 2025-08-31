import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EmployeeDashboard = () => {
  const [employee, setEmployee] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Get token from localStorage
        const token = localStorage.getItem('token');
        
        if (!token) {
          window.location.href = '/';
          return;
        }

        // Set authorization header
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        // Fetch employee profile
        const profileResponse = await axios.get('/api/employees/profile');
        setEmployee(profileResponse.data.data.employee);

        // Fetch today's attendance
        const todayResponse = await axios.get('/api/attendance/today');
        setTodayAttendance(todayResponse.data.data.attendance);

        // Fetch attendance history
        const historyResponse = await axios.get('/api/attendance/user');
        setAttendance(historyResponse.data.data.attendance);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleMarkAttendance = async () => {
    try {
      const response = await axios.post('/api/attendance/manual');
      setTodayAttendance(response.data.data.attendance);
      // Refresh attendance history
      const historyResponse = await axios.get('/api/attendance/user');
      setAttendance(historyResponse.data.data.attendance);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to mark attendance');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}>
        <div style={{ color: 'red' }}>{error}</div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h1>Employee Dashboard</h1>
        <button
          onClick={handleLogout}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>

      {employee && (
        <div style={{
          marginBottom: '2rem',
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          border: '1px solid #dee2e6'
        }}>
          <h2>Welcome, {employee.name}</h2>
          <p><strong>Employee ID:</strong> {employee.employee_id}</p>
          <p><strong>Department:</strong> {employee.department}</p>
          <p><strong>Position:</strong> {employee.position}</p>
        </div>
      )}

      <div style={{
        marginBottom: '2rem',
        padding: '1rem',
        backgroundColor: '#e9ecef',
        borderRadius: '8px',
        border: '1px solid #dee2e6'
      }}>
        <h3>Today's Attendance</h3>
        {todayAttendance ? (
          <div>
            <p><strong>Status:</strong> Checked in</p>
            <p><strong>Check-in Time:</strong> {new Date(todayAttendance.check_in_time).toLocaleString()}</p>
            <p><strong>Method:</strong> {todayAttendance.method}</p>
          </div>
        ) : (
          <div>
            <p>You haven't marked attendance today.</p>
            <button
              onClick={handleMarkAttendance}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Mark Attendance
            </button>
          </div>
        )}
      </div>

      <div>
        <h3>Attendance History</h3>
        {attendance.length > 0 ? (
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            backgroundColor: 'white',
            borderRadius: '4px',
            overflow: 'hidden'
          }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th style={{ padding: '0.75rem', border: '1px solid #dee2e6' }}>Date</th>
                <th style={{ padding: '0.75rem', border: '1px solid #dee2e6' }}>Check-in Time</th>
                <th style={{ padding: '0.75rem', border: '1px solid #dee2e6' }}>Check-out Time</th>
                <th style={{ padding: '0.75rem', border: '1px solid #dee2e6' }}>Method</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((record) => (
                <tr key={record.id}>
                  <td style={{ padding: '0.75rem', border: '1px solid #dee2e6' }}>
                    {new Date(record.check_in_time).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '0.75rem', border: '1px solid #dee2e6' }}>
                    {new Date(record.check_in_time).toLocaleTimeString()}
                  </td>
                  <td style={{ padding: '0.75rem', border: '1px solid #dee2e6' }}>
                    {record.check_out_time ? new Date(record.check_out_time).toLocaleTimeString() : '-'}
                  </td>
                  <td style={{ padding: '0.75rem', border: '1px solid #dee2e6' }}>
                    {record.method}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No attendance records found.</p>
        )}
      </div>
    </div>
  );
};

export default EmployeeDashboard;