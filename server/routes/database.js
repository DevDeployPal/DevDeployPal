const express = require('express');
const router = express.Router();
const { Sequelize } = require('sequelize');

// Middleware to check authentication
const isAuthenticated = (req, res, next) => {
    if (req.isAuthenticated()) {
        return next();
    }
    res.status(401).json({ error: 'Unauthorized' });
};

// Middleware to check admin role
const isAdmin = (req, res, next) => {
    if (req.isAuthenticated() && req.user && req.user.isAdmin) {
        return next();
    }
    res.status(403).json({ error: 'Forbidden: Admin access required' });
};

// Helper function to get Deployment model from req.app
const getDeploymentModel = (req) => {
    return req.app.get('models').Deployment;
};

// READ - Get all entries (deployments) for the authenticated user
router.get('/entries', isAuthenticated, async (req, res) => {
    try {
        const Deployment = getDeploymentModel(req);
        const whereClause = req.user.isAdmin ? {} : { userId: req.user.id };
        const entries = await Deployment.findAll({
            where: whereClause,
            order: [['deployedAt', 'DESC']]
        });
        res.json(entries);
    } catch (error) {
        console.error('Error fetching entries:', error);
        res.status(500).json({ error: 'Failed to fetch entries' });
    }
});

// CREATE - Add a new entry to the database
router.post('/entries', isAuthenticated, async (req, res) => {
    try {
        const Deployment = getDeploymentModel(req);
        const { repoName, commitMessage, status, deployedAt } = req.body;
        
        // Input validation
        if (!repoName || !commitMessage || !status) {
            return res.status(400).json({ error: 'Missing required fields: repoName, commitMessage, status' });
        }
        
        const newEntry = await Deployment.create({
            repoName,
            commitMessage,
            status,
            deployedAt: deployedAt || new Date(),
            userId: req.user.id,
            aiFeedback: 'Manual deployment entry'
        });
        
        res.status(201).json(newEntry);
    } catch (error) {
        console.error('Error creating entry:', error);
        res.status(500).json({ error: 'Failed to create entry' });
    }
});

// UPDATE - Edit an existing entry (RESTful: PUT /entries/:id)
router.put('/entries/:id', isAuthenticated, async (req, res) => {
    try {
        const Deployment = getDeploymentModel(req);
        const { id } = req.params;
        const { repoName, commitMessage, status, deployedAt } = req.body;
        
        const entry = await Deployment.findByPk(id);
        
        if (!entry) {
            return res.status(404).json({ error: 'Entry not found' });
        }
        
        // Check if user owns this entry or is admin
        if (entry.userId !== req.user.id && !req.user.isAdmin) {
            return res.status(403).json({ error: 'Forbidden: You can only edit your own entries' });
        }
        
        await entry.update({
            repoName: repoName || entry.repoName,
            commitMessage: commitMessage || entry.commitMessage,
            status: status || entry.status,
            deployedAt: deployedAt || entry.deployedAt
        });
        
        res.json(entry);
    } catch (error) {
        console.error('Error updating entry:', error);
        res.status(500).json({ error: 'Failed to update entry' });
    }
});

// DELETE - Remove an entry (RESTful: DELETE /entries/:id)
router.delete('/entries/:id', isAuthenticated, async (req, res) => {
    try {
        const Deployment = getDeploymentModel(req);
        const { id } = req.params;
        
        const entry = await Deployment.findByPk(id);
        
        if (!entry) {
            return res.status(404).json({ error: 'Entry not found' });
        }
        
        // Check if user owns this entry or is admin
        if (entry.userId !== req.user.id && !req.user.isAdmin) {
            return res.status(403).json({ error: 'Forbidden: You can only delete your own entries' });
        }
        
        await entry.destroy();
        res.json({ message: 'Entry deleted successfully' });
    } catch (error) {
        console.error('Error deleting entry:', error);
        res.status(500).json({ error: 'Failed to delete entry' });
    }
});

// ADMIN ONLY - Get all users' deployments
router.get('/admin/all-entries', isAdmin, async (req, res) => {
    try {
        const Deployment = getDeploymentModel(req);
        const entries = await Deployment.findAll({
            order: [['deployedAt', 'DESC']]
        });
        res.json(entries);
    } catch (error) {
        console.error('Error fetching all entries:', error);
        res.status(500).json({ error: 'Failed to fetch all entries' });
    }
});

module.exports = router;