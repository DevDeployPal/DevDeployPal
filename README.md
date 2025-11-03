#  DevDeployPal

<p align="center">
  <strong>Your AI-powered deployment assistant.</strong>
  <br />
  Deploy projects with confidence, guided by smart automation and a touch of personality.
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/>
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white"/>
  <img alt="Express.js" src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white"/>
  <img alt="SQLite" src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white"/>
  <img alt="Docker" src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white"/>
</p>

---

## ✨ Current Status: `In Development`

The foundational structure of the application is complete. The frontend and backend services are containerized and can be run locally for development. The current focus is on implementing the core authentication flow and building out the main dashboard.

## 📋 What's Been Done So Far

Here's a summary of the key milestones achieved:

### 💻 Frontend (`/client`)
-   **React Foundation:** Set up a standard `create-react-app` project structure.
-   **Login UI:** Created a visually styled `LoginPage` component from the design mockups.
-   **OAuth Initiation:** Implemented the client-side logic to redirect users to GitHub for authentication.
-   **Component Rendering:** Configured the main `App.jsx` to render the `LoginPage` as the application's entry point.

### 🗄️ Backend (`/server`)
-   **Express Server:** Initialized a robust Node.js server using Express.
-   **Database Integration:** Configured a SQLite database with the Sequelize ORM for data persistence.
-   **API Scaffolding:** Created placeholder routes for authentication (`/api/auth`) and projects (`/api/projects`).
-   **Middleware:** Integrated `cors` to allow cross-origin requests from the frontend and `body-parser` to handle JSON payloads.

### 🐳 DevOps & Containerization
-   **Dockerized Services:** Wrote `Dockerfile`s for both the client and server to create isolated, reproducible environments.
-   **Orchestration:** Built a `docker-compose.yml` file to manage the multi-container application, including networking and port mapping.
-   **Persistent Data:** Configured a Docker volume to ensure the SQLite database persists across container restarts.
-   **Clean Repository:** Established a `.gitignore` file and cleaned the Git history to exclude `node_modules` and other unnecessary files.

---

## 🛠️ Getting Started: Local Development

Follow these steps to set up and run the project on your local machine.

**Prerequisite:** You must have **Docker** and **Docker Compose** installed.

### 1. Clone the Repository
First, clone the project to your local machine.
```bash
git clone <your-repository-url>
cd DevDeployPal
```

### 2. Configure Environment Variables
The frontend needs your GitHub OAuth Client ID to handle logins.

-   Navigate to the `/client` directory.
-   Create a new file named `.env`.
-   Add the following line to the file:

```env
# Filepath: client/.env
REACT_APP_GITHUB_CLIENT_ID=your_github_client_id_here
```
> **Note:** You can get your Client ID by creating a new [GitHub OAuth App](https://github.com/settings/developers). Use `http://localhost:5000/api/auth/github/callback` as the **Authorization callback URL**.

### 3. Build and Run the Containers
From the root directory of the project (`/DevDeployPal`), run the following command:

```bash
docker-compose up --build
```
This command will build the Docker images for the client and server and start the containers.

### 4. Access the Application
Once the containers are running, you can access the services:

-   **Frontend:** Open your browser and navigate to `http://localhost:3000`
-   **Backend API:** The server is accessible at `http://localhost:5000`