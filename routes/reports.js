const express = require('express');
const AnalysisReport = require('../models/AnalysisReport');
const auth = require('../middleware/auth');
const router = express.Router();

// Get all reports
router.get('/', auth, async (req, res) => {
    try {
        const reports = await AnalysisReport.find()
            .populate('T_ID', 'T_ID Type Description Status')
            .populate('Gen_By', 'Name User_ID Role')
            .sort({ Gen_Date: -1 });
        res.json(reports);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create report
router.post('/', auth, async (req, res) => {
    try {
        const { T_ID, File, Summary } = req.body;
        
        const report = new AnalysisReport({
            T_ID,
            Gen_By: req.user._id,
            File,
            Summary
        });

        await report.save();
        await report.populate(['T_ID', 'Gen_By']);
        
        res.status(201).json(report);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update report
router.put('/:id', auth, async (req, res) => {
    try {
        const report = await AnalysisReport.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        ).populate(['T_ID', 'Gen_By']);
        
        if (!report) {
            return res.status(404).json({ message: 'Report not found' });
        }
        
        res.json(report);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Delete report
router.delete('/:id', auth, async (req, res) => {
    try {
        const report = await AnalysisReport.findByIdAndDelete(req.params.id);
        
        if (!report) {
            return res.status(404).json({ message: 'Report not found' });
        }
        
        res.json({ message: 'Report deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;