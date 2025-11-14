const express = require('express');
const router = express.Router();
const db = new sqlite3.Database('./database.sqlite3');
const { Auth } = require('./authRoutes');

// Initialize Auth0
const config = {
    authRequired: false,
    auth0Logout: true,
}


// Read  entries from the database
router.get('/entries', async (req, res) => {
    const postId = req.query.postId;
    try {
        const entries = await db.getEntries(postId);
        res.json(entries);
    } catch (error) {
        console.error('Error', error);
        res.status(404).json({ error: 'Uh oh' });
    }
});

// Create a new entry in the database
router.post('/entries', async (req, res) => {
    const newEntry = req.body;
    try {
        const createdEntry = await db.createEntry(newEntry);
        res.status(201).json(createdEntry);
    } catch (error) {
        console.error('Error', error);
        res.status(404).json({ error: 'Attempted new entry creation, did not succeed' });
    }
});

router.post('/entries/delete', async (req, res) => {
    try {
    const entryId = req.body.entryId;
    await db.deleteEntry(entryId);
    res.status(200).json({ message: 'Entry deleted successfully' });
} catch (error) {
    console.error('Error', error);
    res.status(404).json({ error: 'Something went wrong while deleting the entry' });
}
});

router.post('/entries/edit', async (req, res) => {
    try {
        const updatedEntry = req.body;
        const editedEntry = await db.editEntry(updatedEntry);
        res.status(200).json(editedEntry);
    } catch (error) {
        console.error('Error', error);
        res.status(404).json({ error: 'Entry not able to be edited' });
    }
});


module.exports = router;