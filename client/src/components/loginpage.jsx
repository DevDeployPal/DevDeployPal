import React from "react";
import './loginpage.css';

const LoginPage = () => {
    const handleLogin = () => {
        // 1. Get the Client ID from environment variables
        const githubClientId = process.env.REACT_APP_GITHUB_CLIENT_ID;
        
        // 2. Define where GitHub should redirect the user back to (your backend)
        const redirectUri = 'http://localhost:5000/api/auth/github/callback';

        // 3. Construct the correct GitHub authorization URL
        const authUrl = `https://github.com/login/oauth/authorize?client_id=${githubClientId}&redirect_uri=${redirectUri}&scope=user:email`;

        // 4. Redirect the user to GitHub
        window.location.href = authUrl;
    }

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