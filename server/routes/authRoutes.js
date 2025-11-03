const express = require('express');
const router = express.Router();
const { auth } = require('express-openid-connect');

const config = {
    authRequired: false,
    auth0Logout: true,
    secret: 'a_long_random_string',
    baseURL: 'http://localhost:3000',
    clientID: 'YOUR_CLIENT_ID',
    issuerBaseURL: 'https://YOUR_DOMAIN',
};

// Initialize Auth0
router.use(auth(config));

// Login route
router.get('/login', (req, res) => {
    res.oidc.login();
});

// Logout route
router.get('/logout', (req, res) => {
    res.oidc.logout();
});

// User profile route
router.get('/profile', (req, res) => {
    res.send(req.oidc.user);
});

module.exports = router;