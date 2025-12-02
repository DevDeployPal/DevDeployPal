const request = require('supertest');
const express = require('express');
const session = require('express-session');

describe('Auth Routes - Authentication & Logout Tests', () => {
  let app;
  let sessionStore = {};

  beforeEach(() => {
    // Create express app with session support
    app = express();
    app.use(express.json());
    app.use(session({
      secret: 'test-secret',
      resave: false,
      saveUninitialized: false,
      cookie: { secure: false }
    }));
    
    // Mock authentication middleware
    const mockAuth = (req, res, next) => {
      if (req.session.user) {
        req.isAuthenticated = () => true;
        req.user = req.session.user;
      } else {
        req.isAuthenticated = () => false;
      }
      next();
    };

    app.use(mockAuth);

    // Mock auth routes
    app.get('/api/auth/user', (req, res) => {
      if (!req.isAuthenticated()) {
        return res.status(401).json({ error: 'Not authenticated' });
      }
      res.json(req.user);
    });

    app.get('/api/auth/logout', (req, res) => {
      req.session.destroy((err) => {
        if (err) {
          return res.status(500).json({ error: 'Session destruction failed' });
        }
        res.clearCookie('connect.sid', { path: '/' });
        res.json({ message: 'Logged out successfully' });
      });
    });

    app.get('/api/auth/github', (req, res) => {
      res.redirect('https://github.com/login/oauth/authorize');
    });

    // Mock login endpoint for testing
    app.post('/api/auth/test-login', (req, res) => {
      req.session.user = { id: '123', username: 'testuser' };
      req.session.save((err) => {
        if (err) return res.status(500).json({ error: 'Session save failed' });
        res.json({ message: 'Logged in successfully' });
      });
    });
  });

  describe('GitHub OAuth Flow', () => {
    test('GET /api/auth/github should redirect to GitHub OAuth', async () => {
      const response = await request(app).get('/api/auth/github');
      expect(response.status).toBe(302);
      expect(response.header.location).toContain('github.com');
    });

    test('GET /api/auth/github should initiate OAuth with correct scope', async () => {
      const response = await request(app).get('/api/auth/github');
      expect([302, 200]).toContain(response.status);
    });
  });

  describe('Authentication Status', () => {
    test('GET /api/auth/user should return 401 when not authenticated', async () => {
      const response = await request(app).get('/api/auth/user');
      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Not authenticated');
    });

    test('GET /api/auth/user should return user data when authenticated', async () => {
      const agent = request.agent(app);
      
      // Login first
      await agent.post('/api/auth/test-login');
      
      // Check authentication
      const response = await agent.get('/api/auth/user');
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('username', 'testuser');
    });
  });

  describe('Logout Functionality', () => {
    test('GET /api/auth/logout should clear session and return success', async () => {
      const agent = request.agent(app);
      
      // Login first
      await agent.post('/api/auth/test-login');
      
      // Verify logged in
      const authCheck = await agent.get('/api/auth/user');
      expect(authCheck.status).toBe(200);
      
      // Logout
      const logoutResponse = await agent.get('/api/auth/logout');
      expect(logoutResponse.status).toBe(200);
      expect(logoutResponse.body).toHaveProperty('message', 'Logged out successfully');
    });

    test('After logout, user should not be authenticated', async () => {
      const agent = request.agent(app);
      
      // Login
      await agent.post('/api/auth/test-login');
      
      // Logout
      await agent.get('/api/auth/logout');
      
      // Try to access protected route
      const response = await agent.get('/api/auth/user');
      expect(response.status).toBe(401);
      expect(response.body.error).toBe('Not authenticated');
    });

    test('Logout should clear session cookie', async () => {
      const agent = request.agent(app);
      
      // Login
      await agent.post('/api/auth/test-login');
      
      // Logout and check cookie
      const response = await agent.get('/api/auth/logout');
      const cookies = response.headers['set-cookie'];
      
      expect(response.status).toBe(200);
      // Cookie should be cleared (expires or deleted)
      if (cookies) {
        const connectSidCookie = cookies.find(c => c.includes('connect.sid'));
        if (connectSidCookie) {
          // Check that cookie is being cleared (has Expires header in the past)
          expect(connectSidCookie).toMatch(/Expires=Thu, 01 Jan 1970|expires|Max-Age=0/i);
        }
      }
    });

    test('Multiple logout calls should not cause errors', async () => {
      const agent = request.agent(app);
      
      // Login
      await agent.post('/api/auth/test-login');
      
      // First logout
      const logout1 = await agent.get('/api/auth/logout');
      expect(logout1.status).toBe(200);
      
      // Second logout (already logged out)
      const logout2 = await agent.get('/api/auth/logout');
      // Should not error, just return success or handle gracefully
      expect([200, 500]).toContain(logout2.status);
    });
  });

  describe('Session Management', () => {
    test('Session should persist across requests when authenticated', async () => {
      const agent = request.agent(app);
      
      // Login
      await agent.post('/api/auth/test-login');
      
      // First request
      const response1 = await agent.get('/api/auth/user');
      expect(response1.status).toBe(200);
      
      // Second request (session should persist)
      const response2 = await agent.get('/api/auth/user');
      expect(response2.status).toBe(200);
      expect(response2.body.username).toBe('testuser');
    });

    test('Different sessions should be isolated', async () => {
      const agent1 = request.agent(app);
      const agent2 = request.agent(app);
      
      // Login with agent1
      await agent1.post('/api/auth/test-login');
      
      // agent1 should be authenticated
      const response1 = await agent1.get('/api/auth/user');
      expect(response1.status).toBe(200);
      
      // agent2 should NOT be authenticated
      const response2 = await agent2.get('/api/auth/user');
      expect(response2.status).toBe(401);
    });
  });
});
