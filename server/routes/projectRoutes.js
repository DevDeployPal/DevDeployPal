const express = require('express');
const router = express.Router();


// Route to add a new project
router.post('/projects', async (req, res) => {
    const { name, description } = req.body;
    try {
        const newProject = await db.addProject({ name, description });
        res.status(201).json(newProject);
    } catch (error) {
        res.status(500).json({ message: 'Error adding project', error });
    }
});

// Route to list all projects
router.get('/projects', async (req, res) => {
    try {
        const projects = await db.getAllProjects();
        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving projects', error });
    }
});

module.exports = router;