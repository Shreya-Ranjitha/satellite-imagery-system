const express = require('express');
const Satellite = require('../models/Satellite');
const auth = require('../middleware/auth');
const router = express.Router();

// Get all satellites
router.get('/', auth, async (req, res) => {
    try {
        const satellites = await Satellite.find();
        res.json(satellites);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create satellite
router.post('/', auth, async (req, res) => {
    try {
        const { S_Name, Type, Operator, Resolution } = req.body;
        
        const satellite = new Satellite({
            S_Name,
            Type,
            Operator,
            Resolution
        });

        await satellite.save();
        res.status(201).json(satellite);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update satellite
router.put('/:id', auth, async (req, res) => {
    try {
        const satellite = await Satellite.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        
        if (!satellite) {
            return res.status(404).json({ message: 'Satellite not found' });
        }
        
        res.json(satellite);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Delete satellite
router.delete('/:id', auth, async (req, res) => {
    try {
        const satellite = await Satellite.findByIdAndDelete(req.params.id);
        
        if (!satellite) {
            return res.status(404).json({ message: 'Satellite not found' });
        }
        
        res.json({ message: 'Satellite deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;