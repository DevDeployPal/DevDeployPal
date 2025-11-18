const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const session = require('express-session'); 
const { Sequelize } = require('sequelize');
require('dotenv').config();

// Import services and routes
const AIService = require('./services/aiService');
const GitHubService = require('./services/githubService'); 
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');

// Initialize the app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
// In production, allow same origin (Render serves from same domain)
// In development, allow localhost:3000
const corsOrigin = process.env.NODE_ENV === 'production' 
    ? true  // Allow same origin in production
    : 'http://localhost:3000';  // Allow React dev server in development

app.use(cors({
    origin: corsOrigin,
    credentials: true
}));
app.use(bodyParser.json());

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key-here',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false, // Set to true if using HTTPS
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// // Initialize Passport
// app.use(passport.initialize());
// app.use(passport.session());

// Database setup
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './data/database.sqlite',
    logging: false
});

// Import models
const Deployment = require('./models/Deployment')(sequelize);

// Test database connection and sync
sequelize.authenticate()
    .then(() => {
        console.log('Database connected successfully.');
        return sequelize.sync();
    })
    .then(() => {
        console.log('Database synchronized.');
    })
    .catch(err => {
        console.error('Unable to connect to the database:', err);
    });

// Initialize services
const githubService = new GitHubService(); // Fix capitalization

// Dashboard API endpoints
app.get('/api/deployments', async (req, res) => {
    try {
        // Fetch from GitHub
        const githubDeployments = await githubService.getRecentDeployments();
        
        // Store/update in database and generate AI feedback
        const deploymentsWithAI = [];
        
        for (const deployment of githubDeployments) {
            // Generate AI feedback
            const aiFeedback = await AIService.generateDeploymentFeedback(
                deployment.commitMessage,
                deployment.status,
                deployment.deployedAt
            );

            // Store in database (upsert)
            const [dbDeployment, created] = await Deployment.findOrCreate({
                where: {
                    repoName: deployment.repoName,
                    deployedAt: deployment.deployedAt
                },
                defaults: {
                    ...deployment,
                    aiFeedback
                }
            });

            deploymentsWithAI.push({
                ...deployment,
                aiFeedback: dbDeployment.aiFeedback
            });
        }

        res.json(deploymentsWithAI);
    } catch (error) {
        console.error('Deployments API Error:', error);
        res.status(500).json({ error: 'Failed to fetch deployments' });
    }
});

app.get('/api/dashboard/mood', async (req, res) => {
    try {
        const commitMessages = await githubService.getRecentCommitMessages();
        const mood = await AIService.generateCodeMood(commitMessages);
        res.json({ mood });
    } catch (error) {
        console.error('Mood API Error:', error);
        res.json({ mood: 'coding in the zone' });
    }
});

app.get('/api/dashboard/fortune', async (req, res) => {
    try {
        const fortune = await AIService.generateFortuneCookie();
        res.json({ fortune });
    } catch (error) {
        console.error('Fortune API Error:', error);
        res.json({ fortune: 'Success will come to those who deploy often 🥠' });
    }
});

const path = require('path');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);

// Serve React client build
// In production (Docker), build is in ./public
// In development, build is in ../client/build
const clientBuildPath = process.env.NODE_ENV === 'production' 
    ? path.join(__dirname, 'public')
    : path.join(__dirname, '../client/build');

console.log(`Serving static files from: ${clientBuildPath}`);
console.log(`Environment: ${process.env.NODE_ENV}`);

app.use(express.static(clientBuildPath));

// Catch-all route to serve React app for any non-API routes
app.get(/^(?!\/api).*/, (req, res) => {
    const indexPath = path.join(clientBuildPath, 'index.html');
    console.log(`Serving index.html from: ${indexPath}`);
    res.sendFile(indexPath);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

console.log('Node.js + SQLite server setup complete.');