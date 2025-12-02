import React from "react";
import './loginpage.css';

const LoginPage = () => {
  const handleLogin = () => {
    const api = process.env.REACT_APP_API_URL || 'http://localhost:5000';
    // Server-side prompt parameter forces GitHub to show login selection
    window.location.href = `${api}/api/auth/github`;
  };
    return (
        <div className="login-page-container">
      <div className="browser-window">
        <div className="browser-header">
          <div className="dots">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
        <div className="browser-content">
            <h1>Welcome to DevDeployPal</h1>
            <p>Your friendly web app that helps developers deploy projects with confidence and a touch of personality. It combines smart automation with creative AI features to guide developers through clean, efficient, and fun deployments.</p>
      <button className="login-button" onClick={handleLogin}>
        Login with GitHub
      </button>
        </div>
        </div>
    </div>
    );
}

export default LoginPage;