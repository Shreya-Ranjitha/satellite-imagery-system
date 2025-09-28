const express = require('express');
const auth = require('../../middleware/auth');
const router = express.Router();

// You'll need to create the Satellite model
// const Satellite = require('../../models/Satellite');

// Satellites list page
router.get('/', auth, async (req, res) => {
    try {
        // Placeholder - replace with your actual Satellite model
        const satellites = []; // await Satellite.find().sort({ name: 1 });
        res.render('satellites/index', { 
            satellites,
            user: req.user,
            title: 'Satellite Management',
            currentPage: 'satellites'
        });
    } catch (error) {
        console.error('Error fetching satellites:', error);
        res.status(500).render('error', { 
            message: 'Failed to load satellites',
            error: error.message 
        });
    }
});

// Individual satellite view
router.get('/:id', auth, async (req, res) => {
    try {
        // Placeholder - replace with your actual Satellite model
        const satellite = null; // await Satellite.findById(req.params.id);
        if (!satellite) {
            return res.status(404).render('error', { 
                message: 'Satellite not found' 
            });
        }
        res.render('satellites/detail', { 
            satellite,
            user: req.user,
            title: `Satellite Details`,
            currentPage: 'satellites'
        });
    } catch (error) {
        console.error('Error fetching satellite:', error);
        res.status(500).render('error', { 
            message: 'Failed to load satellite',
            error: error.message 
        });
    }
});

module.exports = router;
