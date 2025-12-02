const express = require('express');
const router = express.Router();
const passport = require('passport');
const GitHubStrategy = require('passport-github2').Strategy;

// Determine the callback URL based on environment
const callbackURL = process.env.NODE_ENV === 'production'
    ? 'https://devdeploypal.onrender.com/api/auth/github/callback'
    : 'http://localhost:5000/api/auth/github/callback';

// Configure GitHub OAuth Strategy
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: callbackURL
  },
  function(accessToken, refreshToken, profile, done) {
    // Store the access token for API calls
    profile.accessToken = accessToken;
    
    // Determine if user is admin based on GitHub username
    // Admin usernames can be configured via ADMIN_GITHUB_USERNAMES env var (comma-separated)
    const adminUsernames = (process.env.ADMIN_GITHUB_USERNAMES || '').split(',').map(u => u.trim().toLowerCase());
    profile.isAdmin = adminUsernames.includes(profile.username.toLowerCase());
    
    return done(null, profile);
  }
));

// Serialize user for session
passport.serializeUser((user, done) => {
  done(null, user);
});

// Deserialize user from session
passport.deserializeUser((user, done) => {
  done(null, user);
});

// GitHub OAuth login route
router.get('/github', (req, res, next) => {
  // Check if this is a request to add more repos (from dashboard)
  const addRepos = req.query.add_repos === 'true';
  
  // If already authenticated and requesting to add repos, redirect to GitHub settings
  if (addRepos && req.isAuthenticated()) {
    // Redirect to GitHub OAuth app authorization page to modify permissions
    const clientId = process.env.GITHUB_CLIENT_ID;
    return res.redirect(`https://github.com/settings/connections/applications/${clientId}`);
  }
  
  passport.authenticate('github', { 
    scope: ['user:email', 'repo'],
    
    // Token revocation on logout is the proper way to force re-auth
  })(req, res, next);
});

// GitHub OAuth callback route
router.get('/github/callback', 
  passport.authenticate('github', { failureRedirect: '/' }),
  (req, res) => {
    // Successful authentication, redirect to dashboard
    res.redirect('/dashboard');
  }
);

// Get current user
router.get('/user', (req, res) => {
  if (req.isAuthenticated()) {
    res.json(req.user);
  } else {
    res.status(401).json({ error: 'Not authenticated' });
  }
});

// Logout route - revokes GitHub token and clears session
router.get('/logout', async (req, res) => {
  // Revoke GitHub OAuth token to force re-authorization on next login
  if (req.user && req.user.accessToken) {
    try {
      const clientId = process.env.GITHUB_CLIENT_ID;
      const clientSecret = process.env.GITHUB_CLIENT_SECRET;
      const token = req.user.accessToken;
      
      // Revoke the OAuth token with GitHub API
      // This forces the user to re-authorize the app on next login
      const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
      const response = await fetch(`https://api.github.com/applications/${clientId}/token`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Basic ${credentials}`,
          'Accept': 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28'
        },
        body: JSON.stringify({ access_token: token })
      });
      
      if (response.ok || response.status === 204) {
        console.log('GitHub token revoked successfully');
      } else {
        console.error('Failed to revoke token:', response.status, await response.text());
      }
    } catch (error) {
      console.error('Error revoking GitHub token:', error.message);
      // Continue with logout even if revocation fails
    }
  }
  
  req.logout((logoutErr) => {
    if (logoutErr) {
      console.error('Logout error:', logoutErr);
      return res.status(500).json({ error: 'Logout failed' });
    }
    req.session.destroy((err) => {
      if (err) {
        console.error('Session destruction error:', err);
        return res.status(500).json({ error: 'Session destruction failed' });
      }
      res.clearCookie('connect.sid', { path: '/' });
      res.json({ message: 'Logged out successfully, GitHub token revoked' });
    });
  });
});

module.exports = router;