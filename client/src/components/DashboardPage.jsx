import React, { useState, useEffect, useCallback } from 'react';
import './DashboardPage.css';

const DashboardPage = () => {
  const [deployments, setDeployments] = useState([]);
  const [mood, setMood] = useState('');
  const [fortune, setFortune] = useState('Success will come to those who deploy often 🥠');
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [editingDeployment, setEditingDeployment] = useState(null);
  const [formData, setFormData] = useState({
    repoName: '',
    commitMessage: '',
    status: 'success'
  });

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
      // Fetch deployments from the new dashboard endpoint
      const deploymentsResponse = await fetch(`${API}/api/dashboard/deployments`, { credentials: 'include' });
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
      const response = await fetch(`${API}/api/auth/logout`, {
        credentials: 'include'
      });
      if (response.ok) {
        // Clear local storage and session storage
        localStorage.clear();
        sessionStorage.clear();
        // Redirect to login page (this will force GitHub OAuth prompt on next login)
        window.location.replace('/login');
      }
    } catch (error) {
      console.error('Error during logout:', error);
      // Still clear storage and redirect even if there's an error
      localStorage.clear();
      sessionStorage.clear();
      window.location.replace('/login');
    }
  };

  const handleUpdateDeployment = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API}/api/entries/${editingDeployment.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setEditingDeployment(null);
        setFormData({ repoName: '', commitMessage: '', status: 'success' });
        fetchDashboardData();
      } else {
        alert('Failed to update deployment');
      }
    } catch (error) {
      console.error('Error updating deployment:', error);
      alert('Error updating deployment');
    }
  };

  const handleDeleteDeployment = async (id) => {
    if (!window.confirm('Are you sure you want to delete this deployment?')) {
      return;
    }
    
    try {
      const response = await fetch(`${API}/api/entries/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      
      if (response.ok) {
        fetchDashboardData();
      } else {
        alert('Failed to delete deployment');
      }
    } catch (error) {
      console.error('Error deleting deployment:', error);
      alert('Error deleting deployment');
    }
  };

  const startEdit = (deployment) => {
    setEditingDeployment(deployment);
    setFormData({
      repoName: deployment.repoName,
      commitMessage: deployment.commitMessage,
      status: deployment.status
    });
  };

  const cancelEdit = () => {
    setEditingDeployment(null);
    setFormData({ repoName: '', commitMessage: '', status: 'success' });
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2>Recent Deployments</h2>
            <button 
              className="action-button" 
              onClick={() => {
                // Redirect to GitHub settings to modify repository access
                window.location.href = `${API}/api/auth/github?add_repos=true`;
              }}
              style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
              title="Manage which repositories this app can access"
            >
              ➕ Manage Repository Access
            </button>
          </div>

          {editingDeployment && (
            <form onSubmit={handleUpdateDeployment} style={{ marginBottom: '1.5rem', padding: '1rem', background: '#fff3cd', borderRadius: '8px' }}>
              <h3>Edit Deployment</h3>
              <div style={{ display: 'grid', gap: '0.8rem' }}>
                <input
                  type="text"
                  placeholder="Repository Name"
                  value={formData.repoName}
                  onChange={(e) => setFormData({ ...formData, repoName: e.target.value })}
                  required
                  style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                />
                <input
                  type="text"
                  placeholder="Commit Message"
                  value={formData.commitMessage}
                  onChange={(e) => setFormData({ ...formData, commitMessage: e.target.value })}
                  required
                  style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                />
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                >
                  <option value="success">Success</option>
                  <option value="failure">Failure</option>
                  <option value="processing">Processing</option>
                </select>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button type="submit" className="action-button">Update Deployment</button>
                  <button type="button" onClick={cancelEdit} className="action-button secondary">Cancel</button>
                </div>
              </div>
            </form>
          )}

          {deployments.length === 0 ? (
            <p className="no-deployments">No deployments found. Connect your GitHub repositories to see deployment history.</p>
          ) : (
            <div className="deployments-table">
              <div className="table-header">
                <div className="col-timestamp">Repository / Timestamp</div>
                <div className="col-status">Status</div>
                <div className="col-feedback">AI Feedback</div>
                <div className="col-mood">Mood of the Code</div>
                <div className="col-fortune">Fortune Cookie</div>
                <div className="col-actions">Actions</div>
              </div>
              {deployments.map((deploy, index) => (
                <div 
                  key={deploy.id || index} 
                  className="table-row"
                >
                  <div className="col-timestamp" onClick={() => deploy.repoUrl && window.open(deploy.repoUrl, '_blank')} style={{ cursor: deploy.repoUrl ? 'pointer' : 'default' }}>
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
                  <div className="col-mood">
                    "{deploy.mood || mood}" 😊
                  </div>
                  <div className="col-fortune">
                    {deploy.fortune || fortune}
                  </div>
                  <div className="col-actions">
                    {deploy.id && (
                      <>
                        <button 
                          onClick={() => startEdit(deploy)}
                          style={{ padding: '0.3rem 0.6rem', marginRight: '0.3rem', background: '#ffc107', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                        >
                          ✏️ Edit
                        </button>
                        <button 
                          onClick={() => handleDeleteDeployment(deploy.id)}
                          style={{ padding: '0.3rem 0.6rem', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                        >
                          🗑️ Delete
                        </button>
                      </>
                    )}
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
            onClick={fetchDashboardData}
          >
            🔄 Refresh Data
          </button>
          <button 
            className="action-button secondary"
            onClick={() => window.open('https://github.com', '_blank')}
          >
            🚀 View GitHub
          </button>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;