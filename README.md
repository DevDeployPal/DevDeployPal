<h1 align="center">DevDeployPal 💁🏾‍♀️</h1>

<p align="center">
  <strong>Your AI-powered deployment assistant with personality!</strong>
  <br />
  Deploy projects with confidence, guided by smart automation, fun AI features, and a vibrant pink aesthetic.
</p>

---

##  Technologies Used

- **Frontend:** React 19.0.0, React Router 7.1.1
- **Backend:** Node.js 22.x, Express.js 4.21.2
- **Database:** SQLite 3.47.2 with Sequelize ORM 6.37.5
- **Authentication:** Passport.js with GitHub OAuth 2.0
- **Security:** Helmet 8.1.0, express-rate-limit 8.2.1, express-validator 7.3.1
- **Session Management:** express-session with connect-sqlite3
- **AI Integration:** OpenAI API (optional)
- **Testing:** Jest 29.7.0, Supertest 7.0.0
- **CI/CD:** GitHub Actions with automated testing and deployment
- **Deployment:** Docker, Render.com
- **Dependency Management:** Dependabot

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
    - `/api/admin/deployments/:id` - Delete any deployment (admin only)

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

**Prerequisites:**
- Docker Desktop installed and running
- Environment variables configured in `.env` files (see step 3 above)

**Important:** Docker is configured for production deployment only. For local development, use the standard setup above (npm start).

If you want to test Docker locally:

```bash
# Ensure Docker Desktop is running
docker-compose up --build
```

**Note:** Make sure all required environment variables are set in your `.env` files before building. Docker deployment requires:
- Server `.env` with all OAuth credentials
- Client `.env` with API configuration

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
7. Deploy!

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

##  Security Features (OWASP Top 10 Protection)

DevDeployPal implements comprehensive security measures:

- **A01:2021 – Broken Access Control**
  - Role-based access control (RBAC) with user and admin roles
  - Resource ownership validation
  - Protected API endpoints with authentication middleware
  
- **A02:2021 – Cryptographic Failures**
  - Secure session management with HttpOnly cookies
  - Environment-based secure cookie configuration
  - Encrypted OAuth tokens
  
- **A03:2021 – Injection**
  - Input validation using express-validator
  - Parameterized database queries with Sequelize ORM
  - Request sanitization middleware
  
- **A04:2021 – Insecure Design**
  - Security-first architecture with middleware layers
  - Principle of least privilege implementation
  - Secure OAuth 2.0 flow
  
- **A05:2021 – Security Misconfiguration**
  - Helmet.js security headers (CSP, HSTS, X-Frame-Options)
  - Environment-aware CORS configuration
  - Disabled unnecessary features and error details in production
  
- **A06:2021 – Vulnerable and Outdated Components**
  - Dependabot automated weekly dependency updates
  - npm audit in CI/CD pipeline
  - Regular security scanning
  
- **A07:2021 – Identification and Authentication Failures**
  - GitHub OAuth 2.0 authentication
  - Secure session management with SQLite store
  - Failed authentication logging and monitoring
  
- **A08:2021 – Software and Data Integrity Failures**
  - GitHub Actions with signed commits
  - Dependency integrity checks
  - Version-locked dependencies
  
- **A09:2021 – Security Logging and Monitoring Failures**
  - Security event logging middleware
  - Suspicious activity detection
  - Failed authentication tracking
  
- **A10:2021 – Server-Side Request Forgery (SSRF)**
  - Validated external API calls
  - Rate limiting on all API endpoints (100 req/15min)
  - Stricter rate limiting on authentication endpoints (10 req/15min)

---

##  Admin Management Capabilities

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

### Setting Up the First Admin

After deploying, you'll need to manually promote the first admin user:

1. **Login to the application** with GitHub OAuth
2. **Access your database:**
   - **Local:** Open `server/data/database.sqlite` with a SQLite browser
   - **Render:** Use the Render shell or connect to your database
3. **Run this SQL command:**
   ```sql
   UPDATE Users SET role = 'admin' WHERE githubId = 'YOUR_GITHUB_ID';
   ```
4. **Find your GitHub ID:**
   - Visit: `https://api.github.com/users/YOUR_GITHUB_USERNAME`
   - Use the `id` value (not the username)

After this, admins can promote other users via the API endpoint:
```bash
POST /api/auth/admin/promote/:userId
```

---

**Made with 💖 and lots of ☕ - Everyone loves pink and coding!**