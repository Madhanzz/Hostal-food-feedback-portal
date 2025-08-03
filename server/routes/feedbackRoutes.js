// ---- server/routes/feedbackRoutes.js ----
const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

// Submit General Feedback
router.post('/general', async (req, res) => {
    try {
        const feedback = new Feedback({
            ...req.body,
            type: 'General',
            date: new Date(),
            day: new Date().toLocaleString('en-US', { weekday: 'long' })
        });
        await feedback.save();
        res.send('General Feedback Submitted');
    } catch (error) {
        console.error(error);
        res.status(500).send('Failed to submit general feedback');
    }
});

// Submit Specific Feedback
router.post('/specific', async (req, res) => {
    try {
        const feedback = new Feedback({
            ...req.body,
            type: 'Specific',
            date: new Date(),
            day: new Date().toLocaleString('en-US', { weekday: 'long' })
        });
        await feedback.save();
        res.send('Specific Feedback Submitted');
    } catch (error) {
        console.error(error);
        res.status(500).send('Failed to submit specific feedback');
    }
});

// Get Analytics
router.get('/analytics', async (req, res) => {
    try {
        const feedbacks = await Feedback.find();
        res.json(feedbacks);
    } catch (error) {
        console.error(error);
        res.status(500).send('Failed to get analytics data');
    }
});

module.exports = router;