#  DevDeployPal 💁🏾‍♀️

<p align="center">
  <strong>Your AI-powered deployment assistant with personality!</strong>
  <br />
  Deploy projects with confidence, guided by smart automation, fun AI features, and a vibrant pink aesthetic.
</p>

<p align="center">
 NODE.JS, React, Express.Js, SQLite, Docker, GitHub OAuth
</p>

---

###  Authentication & Authorization
- **GitHub OAuth Integration:** Secure login via GitHub using Passport.js and passport-github2
- **Session Management:** Persistent user sessions with Express session middleware
- **Protected Routes:** Authentication-based routing with automatic redirects
- **Dynamic Callback URLs:** Environment-aware OAuth configuration for local and production deployments
- **Role-Based Access Control:** User and admin roles with different permission levels
- **User Model:** Database tracking of users with GitHub ID, username, email, role, and last login
- **Resource Ownership:** Users can only access and modify their own deployments
- **Admin Privileges:** Admins have full access to all resources and admin-only endpoints

###  Dashboard Features
- **Recent Deployments Table:** 5-column comprehensive view showing:
  - Repository name with clickable GitHub links
  - Deployment status badges (success, failed, pending)
  - AI-generated feedback for each deployment
  - Unique "Mood of the Code" messages
  - Random deployment fortune cookies
- **Real-time Data:** Fetches latest deployment information from GitHub Actions
- **Interactive Elements:** Hover effects, clickable rows, and smooth transitions
- **Quick Actions:** Deploy new projects and refresh data with one click

### AI-Powered Insights
- **Deployment Feedback:** Context-aware messages based on deployment status
- **Code Mood Generator:** 10 different developer-themed mood messages per deployment
- **Fortune Cookies:** 10 unique fortune cookie messages with coding wisdom
- **Smart Variety:** Random generation ensures no repetitive messages

### Data Management
- **SQLite Database:** Lightweight, persistent storage with Sequelize ORM
- **Deployment Tracking:** Stores repository names, commit messages, timestamps, AI feedback, and user ownership
- **User Management:** Tracks user accounts, roles, activity status, and login history
- **GitHub Integration:** Fetches deployment data from GitHub Actions workflows
- **Automatic Syncing:** Database automatically syncs and creates tables on startup

##  What's Been Implemented

###  Frontend (`/client`)
-   **React Router v7:** Multi-page navigation with protected routes
-   **Login Page:** Styled login component with GitHub OAuth integration
-   **Dashboard Page:** Comprehensive deployment dashboard with interactive table
-   **Authentication Flow:** Automatic redirect logic based on user authentication state
-   **Responsive Design:** Mobile-first design with breakpoints for tablets and desktops
-   **Custom Styling:** Pink theme with black accents, bubble fonts, and smooth animations
-   **Environment Configuration:** `.env` file for GitHub OAuth client ID

### Backend (`/server`)
-   **Express Server:** RESTful API with organized route structure
-   **Passport Authentication:** GitHub OAuth 2.0 implementation with session management
-   **Database Layer:** SQLite with Sequelize ORM, Deployment and User models
-   **GitHub Service:** Integration with GitHub API to fetch repositories and Actions data
-   **AI Service:** OpenAI integration with fallback messages (optional API key)
-   **Dynamic Content Generation:** Random mood and fortune generators for variety
-   **CORS Configuration:** Environment-aware CORS settings for local and production
-   **Security Middleware:** Rate limiting, helmet security headers, input sanitization, and security logging
-   **Authorization Middleware:** Authentication checks, admin verification, and resource ownership validation
-   **API Endpoints:**
    - `/api/auth/github` - GitHub OAuth login
    - `/api/auth/github/callback` - OAuth callback handler
    - `/api/auth/user` - Get current authenticated user
    - `/api/auth/logout` - User logout
    - `/api/auth/admin/promote/:userId` - Promote user to admin (admin only)
    - `/api/auth/admin/users` - List all users (admin only)
    - `/api/dashboard/deployments` - Fetch user's deployments with AI insights (authenticated)
    - `/api/dashboard/mood` - Get code mood (authenticated)
    - `/api/dashboard/fortune` - Get fortune cookie (authenticated)
    - `/api/deployments` - Get deployments (authenticated, users see own, admins see all)
    - `/api/deployments/:id` - Get, update, or delete specific deployment (owner or admin only)
    - `/api/admin/stats` - Get deployment statistics (admin only)
    - `/api/admin/deployments/:id` - Delete any deployment (admin only) session management
-   **Database Layer:** SQLite with Sequelize ORM and Deployment model
-   **GitHub Service:** Integration with GitHub API to fetch repositories and Actions data
-   **AI Service:** OpenAI integration with fallback messages (optional API key)
-   **Dynamic Content Generation:** Random mood and fortune generators for variety
-   **CORS Configuration:** Environment-aware CORS settings for local and production
-   **API Endpoints:**
    - `/api/auth/github` - GitHub OAuth login
    - `/api/auth/github/callback` - OAuth callback handler
    - `/api/auth/user` - Get current authenticated user
    - `/api/auth/logout` - User logout
    - `/api/deployments` - Fetch deployments with AI insights
    - `/api/dashboard/mood` - Get code mood (legacy endpoint)
    - `/api/dashboard/fortune` - Get fortune cookie (legacy endpoint)

###  Testing & CI/CD
-   **Jest Test Suite:** 7 passing tests for server functionality
-   **Supertest Integration:** API endpoint testing
-   **GitHub Actions:** Enhanced CI/CD pipeline with security audit, testing, building, and deployment stages
-   **Test Coverage:** Server routes, authentication, and project endpoints with coverage reporting
-   **Security Audits:** Automated npm audit runs on both server and client dependencies
-   **Continuous Deployment:** Automatic deployment to Render on successful merge to main branch
-   **Dependabot:** Automated weekly dependency updates for npm packages, GitHub Actions, and Docker images
-   **Environment Variables:** Configurable deployment settings
-   **Render Deployment:** `render.yaml` configuration for cloud deployment

###  Testing & CI/CD
-   **Jest Test Suite:** 7 passing tests for server functionality
-   **Supertest Integration:** API endpoint testing
-   **GitHub Actions:** CI/CD pipeline with automated testing
-   **Test Coverage:** Server routes, authentication, and project endpoints

---

##  Getting Started: Local Development

Follow these steps to set up and run the project on your local machine.

**Prerequisites:** 
- Node.js (v20 or higher)
- npm
- GitHub account for OAuth

### 1. Clone the Repository
git clone https://github.com/DevDeployPal/DevDeployPal.git
cd DevDeployPal

### 2. Set Up GitHub OAuth App
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **New OAuth App**
3. Fill in the details:
   - **Application name:** DevDeployPal (or your preferred name)
   - **Homepage URL:** `http://localhost:3000`
   - **Authorization callback URL:** `http://localhost:5000/api/auth/github/callback`
4. Click **Register application**
5. Copy your **Client ID** and **Client Secret**

### 3. Configure Environment Variables

**Server Environment (required):**
Create `server/.env`:
```env
GITHUB_CLIENT_ID=your_github_oauth_client_id
GITHUB_CLIENT_SECRET=your_github_oauth_client_secret
GITHUB_TOKEN=your_github_personal_access_token
GITHUB_USERNAME=your_github_username
SESSION_SECRET=your_random_session_secret_here
NODE_ENV=development
PORT=5000

# Optional: For AI-powered features
OPENAI_API_KEY=your_openai_api_key_here
```
# Optional: For AI-powered features
OPENAI_API_KEY=your_openai_api_key_here
```

**Client Environment (required):**
Create `client/.env`:
```env
REACT_APP_GITHUB_CLIENT_ID=your_github_oauth_client_id
REACT_APP_API_URL=http://localhost:5000
```

> **Tip:** Generate a secure session secret with: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`

### 4. Install Dependencies

**Install server dependencies:**
```bash
cd server
npm install
```

**Install client dependencies:**
```bash
cd ../client
npm install
```

### 5. Run the Application

**Start the backend server:**
```bash
cd server
npm start
```
The server will run on `http://localhost:5000`

**Start the frontend (in a new terminal):**
```bash
cd client
npm start
```
The client will run on `http://localhost:3000`

### 6. Access the Application
- **Frontend:** `http://localhost:3000`
- **Backend API:** `http://localhost:5000`

### 7. Login Flow
1. Navigate to `http://localhost:3000`
2. Click **"Login with GitHub"**
3. Authorize the application on GitHub
4. You'll be redirected back to the dashboard

---

##  Docker Deployment (Alternative)

If you prefer using Docker:

```bash
docker-compose up --build
```

Make sure to configure your `.env` files before building!

---

##  Production Deployment (Render)

The app is configured for deployment on Render.com:

1. **Fork or clone** this repository
2. **Create a new Web Service** on Render
3. **Connect your GitHub repository**
4. Configure **Environment Variables** in Render dashboard:
   - `GITHUB_CLIENT_ID`
   - `GITHUB_CLIENT_SECRET`
   - `GITHUB_TOKEN`
   - `GITHUB_USERNAME`
   - `SESSION_SECRET`
   - `NODE_ENV=production`
   - `OPENAI_API_KEY` (optional)
5. Update your **GitHub OAuth App callback URL** to: `https://your-app.onrender.com/api/auth/github/callback`
6. Add **GitHub Secret** for automatic deployment:
   - Go to repository Settings > Secrets and variables > Actions
   - Add `RENDER_DEPLOY_HOOK` with your Render deploy hook URL
7. Deploy!UB_CLIENT_SECRET`
   - `GITHUB_TOKEN`
   - `SESSION_SECRET`
   - `NODE_ENV=production`
5. Update your **GitHub OAuth App callback URL** to: `https://your-app.onrender.com/api/auth/github/callback`
6. Deploy!

---

##  Running Tests

```bash
cd server
npm test
```

Tests include:
- Server initialization
- Authentication routes
- Project endpoints
- Database operations

---

##  Project Structure

```
DevDeployPal/
├── .github/
│   ├── workflows/
│   │   ├── ci-cd.yml          # Enhanced CI/CD pipeline
│   │   ├── docker-image.yml   # Docker build workflow
│   │   └── dependabot.yml     # Automated dependency updates
│   └── .vscode/
│       └── settings.json
│
├── client/                     # React frontend
│   ├── build/                 # Production build output
│   │   ├── static/
│   │   │   ├── css/
│   │   │   │   └── main.aee595e0.css
│   │   │   └── js/
│   │   │       ├── main.217b1084.js
│   │   │       └── main.217b1084.js.LICENSE.txt
│   │   ├── asset-manifest.json
│   │   └── index.html
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── DashboardPage.css
│   │   │   ├── loginpage.jsx
│   │   │   └── loginpage.css
│   │   ├── App.jsx           # Main app with routing
│   │   ├── index.js          # Entry point
│   │   └── index.css
│   ├── .env                   # Client environment variables
│   └── package.json
│
├── server/                     # Node.js backend
│   ├── data/                  # SQLite database storage
│   │   └── database.sqlite
│   ├── middleware/            # Security and auth middleware
│   │   ├── auth.js           # Authentication and authorization
│   │   └── security.js       # Rate limiting, helmet, sanitization
│   ├── models/                # Sequelize models
│   │   ├── Deployment.js     # Deployment model with user ownership
│   │   └── User.js           # User model with roles
│   ├── routes/                # API routes
│   │   ├── authRoutes.js     # Authentication and admin endpoints
│   │   ├── database.js       # Database routes
│   │   ├── deploymentRoutes.js  # Deployment CRUD with RBAC
│   │   └── projectRoutes.js  # Project management
│   ├── services/              # Business logic
│   │   ├── aiService.js      # OpenAI integration
│   │   └── githubService.js  # GitHub API integration
│   ├── tests/                 # Jest test suite
│   │   ├── auth.test.js
│   │   ├── project.test.js
│   │   └── server.test.js
│   ├── .env                   # Server environment variables
│   ├── Dockerfile             # Server Docker configuration
│   ├── index.js               # Server entry point
│   ├── jest.config.json       # Jest test configuration
│   └── package.json
│
├── .dockerignore
├── .gitignore
├── docker-compose.yml          # Docker orchestration
├── Dockerfile                  # Main Docker configuration
├── README.md                   # This file
└── render.yaml                 # Render deployment config
```

---

## Admin Management

The application supports role-based access control with two roles: user and admin.

### Setting Up an Admin User

By default, all users are created with the user role. To promote a user to admin:

**Option 1: Direct Database Update**
```sql
UPDATE Users SET role = 'admin' WHERE githubId = 'YOUR_GITHUB_ID';
```

**Option 2: Using Admin API (requires existing admin)**
```bash
curl -X POST http://localhost:5000/api/auth/admin/promote/USER_ID \
  -H "Cookie: connect.sid=ADMIN_SESSION_COOKIE"
```

### Admin Capabilities

Admins have access to:
- View all deployments from all users
- Delete any deployment
- View all registered users
- Promote other users to admin
- Access deployment statistics
- Full CRUD operations on all resources

Regular users can only:
- View their own deployments
- Create new deployments
- Update their own deployments
- Delete their own deployments


---

- Everyone loves pink and coding! 💖