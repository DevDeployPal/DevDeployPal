const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const session = require('express-session'); 
const SQLiteStore = require('connect-sqlite3')(session);
const passport = require('passport');
const { Sequelize } = require('sequelize');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
require('dotenv').config();

// Import services and routes
const AIService = require('./services/aiService');
const GitHubService = require('./services/githubService'); 
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const databaseRoutes = require('./routes/database');

// Initialize the app
const app = express();
const PORT = process.env.PORT || 5000;

// Security Middleware 
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'"],
            imgSrc: ["'self'", "data:", "https:"],
        },
    },
}));

// Rate limiting to prevent brute force attacks
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Middleware

const corsOrigin = process.env.NODE_ENV === 'production' 
    ? 'https://devdeploypal.onrender.com'  // Production origin
    : 'http://localhost:3000';  // Allow React dev server in development

app.use(cors({
    origin: corsOrigin,
    credentials: true,
    optionsSuccessStatus: 200
}));
app.use(bodyParser.json({ limit: '10kb' })); // Limit body size to prevent DOS
app.use(mongoSanitize()); // Sanitize data to prevent NoSQL injection
app.use(xss()); // Prevent XSS attacks

// Session configuration with SQLite store
const sessionConfig = {
  secret: process.env.SESSION_SECRET || 'your-secret-key-here',
  resave: false,
  saveUninitialized: false,
  store: new SQLiteStore({
    db: 'sessions.sqlite',
    dir: './data',
    table: 'sessions',
    // Clean up expired sessions every hour
    concurrentDB: true
  }),
  cookie: { 
    secure: process.env.NODE_ENV === 'production', // Use secure cookies in production
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    sameSite: process.env.NODE_ENV === 'production' ? 'lax' : 'lax'
  }
};

// In production, trust first proxy (Render)
if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

app.use(session(sessionConfig));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Database setup
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './data/database.sqlite',
    logging: false
});

// Import models
const Deployment = require('./models/Deployment')(sequelize);

// Make models available to routes
app.set('models', { Deployment });

// Test database connection and sync
sequelize.authenticate()
    .then(() => {
        console.log('Database connected successfully.');
        // Use alter: true to update schema without losing data
        return sequelize.sync({ alter: true });
    })
    .then(() => {
        console.log('Database synchronized and schema updated.');
    })
    .catch(err => {
        console.error('Unable to connect to the database:', err);
    });

// Initialize services
const githubService = new GitHubService(); // Fix capitalization

// Dashboard API endpoints
app.get('/api/deployments', async (req, res) => {
    try {
        // Get user ID if authenticated
        const userId = req.user ? req.user.id : null;
        
        // Fetch from GitHub
        const githubDeployments = await githubService.getRecentDeployments();
        
        // Store/update in database and generate AI feedback
        const deploymentsWithAI = [];
        
        // Random mood and fortune generators
        const moods = [
            "coding in the zone",
            "vibing with the commits",
            "feeling productive",
            "debugging vibes",
            "smooth sailing",
            "ready to deploy",
            "caffeine-powered",
            "late night coding energy",
            "pushing code confidently",
            "merge conflict survivor"
        ];
        
        const fortunes = [
            "Success will come to those who deploy often 🥠",
            "Your next commit will be bug-free ✨",
            "A merge conflict avoided is a merge conflict earned 🎯",
            "Code reviews bring wisdom and patience 📚",
            "Your deployment will inspire others 🌟",
            "The staging environment is your friend 🤝",
            "Git push with confidence, the tests will pass 💪",
            "Smooth deploys are in your future 🚀",
            "Your code will run flawlessly in production 💎",
            "Documentation you write today saves hours tomorrow 📝"
        ];
        
        for (const deployment of githubDeployments) {
            // Generate AI feedback
            const aiFeedback = await AIService.generateDeploymentFeedback(
                deployment.commitMessage,
                deployment.status,
                deployment.deployedAt
            );
            
            // Generate random mood and fortune for variety
            const mood = moods[Math.floor(Math.random() * moods.length)];
            const fortune = fortunes[Math.floor(Math.random() * fortunes.length)];

            // Store in database (upsert) - only save fields that exist in model
            const [dbDeployment, created] = await Deployment.findOrCreate({
                where: {
                    repoName: deployment.repoName,
                    deployedAt: deployment.deployedAt
                },
                defaults: {
                    repoName: deployment.repoName,
                    commitMessage: deployment.commitMessage,
                    status: deployment.status,
                    deployedAt: deployment.deployedAt,
                    aiFeedback,
                    userId: userId
                }
            });

            deploymentsWithAI.push({
                ...deployment,
                aiFeedback: dbDeployment.aiFeedback,
                mood: mood,
                fortune: fortune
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

// Add cache prevention middleware for auth routes
app.use('/api/auth', (req, res, next) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api', databaseRoutes); // Mount CRUD routes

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