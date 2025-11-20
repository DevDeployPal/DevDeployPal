#  DevDeployPal 💁🏾‍♀️

<p align="center">
  <strong>Your AI-powered deployment assistant with personality!</strong>
  <br />
  Deploy projects with confidence, guided by smart automation, fun AI features, and a vibrant pink aesthetic.
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/>
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white"/>
  <img alt="Express.js" src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white"/>
  <img alt="SQLite" src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white"/>
  <img alt="Docker" src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white"/>
  <img alt="GitHub OAuth" src="https://img.shields.io/badge/GitHub_OAuth-181717?style=for-the-badge&logo=github&logoColor=white"/>
</p>

---

## ✨ Features

### 🎨 Beautiful UI Design
- **Pink & Black Theme:** Eye-catching bubble-styled design with light pink banner and black background
- **Custom Typography:** New Century Schoolbook font for a clean, professional look
- **Responsive Design:** Fully responsive layout that adapts to desktop, tablet, and mobile screens
- **Bubble Font Header:** Bold "DevDeployPal" logo with 3D shadow effects and rounded styling

### 🔐 Authentication
- **GitHub OAuth Integration:** Secure login via GitHub using Passport.js and passport-github2
- **Session Management:** Persistent user sessions with Express session middleware
- **Protected Routes:** Authentication-based routing with automatic redirects
- **Dynamic Callback URLs:** Environment-aware OAuth configuration for local and production deployments

### 📊 Dashboard Features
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
- **Deployment Tracking:** Stores repository names, commit messages, timestamps, and AI feedback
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

### DevOps & Containerization
-   **Multi-stage Dockerfile:** Optimized Docker builds for client and server
-   **Docker Compose:** Orchestration for local development environment
-   **Persistent Volumes:** SQLite database persistence across container restarts
-   **Production Build:** Static file serving for React production build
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
SESSION_SECRET=your_random_session_secret_here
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
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── LoginPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   └── *.css
│   │   ├── App.jsx        # Main app with routing
│   │   └── index.js       # Entry point
│   ├── .env               # Client environment variables
│   └── package.json
│
├── server/                # Node.js backend
│   ├── data/             # SQLite database
│   ├── models/           # Sequelize models
│   ├── routes/           # API routes
│   │   ├── authRoutes.js
│   │   └── projectRoutes.js
│   ├── services/         # Business logic
│   │   ├── aiService.js
│   │   └── githubService.js
│   ├── tests/            # Jest tests
│   ├── .env              # Server environment variables
│   ├── index.js          # Server entry point
│   └── package.json
│
├── docker-compose.yml    # Docker orchestration
├── Dockerfile            # Docker configuration
├── render.yaml           # Render deployment config
└── README.md             # This file
```

---

## 🎨 Design Features

### Color Palette
- **Primary:** Light Pink (`#ffc0cb`)
- **Accent:** Hot Pink (`#ff1493`)
- **Background:** Black (`#000`)
- **Text:** Black on white cards, white on pink header

### Typography
- **Body:** New Century Schoolbook, TeX Gyre Schola, serif
- **Logo:** Arial Black with bubble effect and 3D shadow
- **Buttons:** Bold, uppercase with letter spacing

### Interactive Elements
- Hover effects on table rows
- Clickable deployment rows linking to GitHub repos
- Smooth transitions and animations
- 3D button shadows with offset on hover



- Everyone loves pink and coding! 💖