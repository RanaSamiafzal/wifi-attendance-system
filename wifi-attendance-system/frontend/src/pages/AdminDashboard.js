import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        // Get token from localStorage
        const token = localStorage.getItem('token');
        
        if (!token) {
          window.location.href = '/';
          return;
        }

        // Set authorization header
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        // Fetch dashboard statistics
        const statsResponse = await axios.get('/api/admin/dashboard');
        setStats(statsResponse.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch dashboard statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  const handleWifiScan = async () => {
    try {
      const response = await axios.post('/api/attendance/wifi/scan');
      alert(response.data.message);
      // Refresh stats
      const statsResponse = await axios.get('/api/admin/dashboard');
      setStats(statsResponse.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to scan network');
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
        <h1>Admin Dashboard</h1>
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

      {stats && (
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{
            flex: 1,
            padding: '1rem',
            backgroundColor: '#007bff',
            color: 'white',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h2>{stats.totalEmployees}</h2>
            <p>Total Employees</p>
          </div>
          
          <div style={{
            flex: 1,
            padding: '1rem',
            backgroundColor: '#28a745',
            color: 'white',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h2>{stats.presentEmployees}</h2>
            <p>Present Today</p>
          </div>
          
          <div style={{
            flex: 1,
            padding: '1rem',
            backgroundColor: '#ffc107',
            color: 'black',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h2>{stats.absentEmployees}</h2>
            <p>Absent Today</p>
          </div>
          
          <div style={{
            flex: 1,
            padding: '1rem',
            backgroundColor: '#17a2b8',
            color: 'white',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h2>{stats.pendingLeaves}</h2>
            <p>Pending Leaves</p>
          </div>
        </div>
      )}

      <div style={{ marginBottom: '2rem' }}>
        <h2>Attendance Management</h2>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button
            onClick={handleWifiScan}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Scan Network for Attendance
          </button>
          
          <button
            onClick={() => window.location.href = '/admin/employees'}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Manage Employees
          </button>
          
          <button
            onClick={() => window.location.href = '/admin/reports'}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            View Reports
          </button>
        </div>
      </div>

      <div>
        <h2>Leave Requests</h2>
        <button
          onClick={() => window.location.href = '/admin/leaves'}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Manage Leave Requests
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;