import React, { useState, useEffect, useCallback } from 'react';
import './DashboardPage.css';

const DashboardPage = () => {
  const [deployments, setDeployments] = useState([]);
  const [mood, setMood] = useState('');
  const [fortune, setFortune] = useState('Success will come to those who deploy often 🥠');
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const fetchUserData = useCallback(async () => {
    try {
      const response = await fetch(`${API}/api/auth/user`, { credentials: 'include' });
      if (response.ok) setUser(await response.json());
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  }, [API]);

  const fetchDashboardData = useCallback(async () => {
    try {
      // Fetch deployments
      const deploymentsResponse = await fetch(`${API}/api/deployments`, { credentials: 'include' });
      const deploymentsData = await deploymentsResponse.json();
      // API returns array directly, not { deployments: [...] }
      setDeployments(deploymentsData);
      // Fetch mood
      const moodResponse = await fetch(`${API}/api/dashboard/mood`, {
        credentials: 'include'
      });
        setMood((await moodResponse.json()).mood);

      // Fetch fortune
      const fortuneResponse = await fetch(`${API}/api/dashboard/fortune`, {
        credentials: 'include'
      });
      setFortune((await fortuneResponse.json()).fortune);

      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  }, [API]);

  useEffect(() => {
    fetchDashboardData();
    fetchUserData();
  }, [fetchDashboardData, fetchUserData]);

  const handleLogout = async () => {
    try {
      await fetch(`${API}/api/auth/logout`, {
        credentials: 'include'
      });
    } catch (error) {
      console.error('Error during logout:', error);
    }
    window.location.href = '/';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return '✅';
      case 'failed': return '❌';
      case 'pending': return '⏳';
      default: return '❓';
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading your deployments...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="logo">DevDeployPal</h1>
        <div className="user-section">
          {user && <span className="user-name">Welcome, {user.username || user.displayName}!</span>}
          <span className="user-icon">💁🏾‍♀️</span>
          <button className="logout-button" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="card recent-deployments">
          <h2>Recent Deployments</h2>
          {deployments.length === 0 ? (
            <p className="no-deployments">No deployments found. Connect your GitHub repositories to see deployment history.</p>
          ) : (
            <div className="deployments-table">
              <div className="table-header">
                <div className="col-timestamp">Repository / Timestamp</div>
                <div className="col-status">Status</div>
                <div className="col-feedback">AI Feedback</div>
              </div>
              {deployments.map((deploy, index) => (
                <div 
                  key={index} 
                  className="table-row"
                  onClick={() => deploy.repoUrl && window.open(deploy.repoUrl, '_blank')}
                  style={{ cursor: deploy.repoUrl ? 'pointer' : 'default' }}
                >
                  <div className="col-timestamp">
                    <div className="repo-name">{deploy.repoName} 🔗</div>
                    <div className="commit-message">{deploy.commitMessage}</div>
                    <div className="timestamp">{formatDate(deploy.deployedAt)}</div>
                  </div>
                  <div className="col-status">
                    <span className={`status-badge ${deploy.status}`}>
                      {getStatusIcon(deploy.status)} {deploy.status}
                    </span>
                  </div>
                  <div className="col-feedback">
                    {deploy.aiFeedback || 'Generating feedback...'}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card quick-actions">
          <h2>Quick Actions</h2>
          <button 
            className="action-button"
            onClick={() => window.open('https://github.com', '_blank')}
          >
            🚀 Deploy New Project
          </button>
          <button 
            className="action-button secondary"
            onClick={fetchDashboardData}
          >
            🔄 Refresh Data
          </button>
        </section>

        <div className="funny-features">
          <section className="card mood-card">
            <h3>Mood of the Code</h3>
            <p className="mood-text">"{mood}" 😊</p>
          </section>
          <section className="card fortune-card">
            <h3>Deployment Fortune Cookie</h3>
            <p className="fortune-text">{fortune}</p>
          </section>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;