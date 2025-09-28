const express = require('express');
const ImageryRequest = require('../models/ImageryRequest');
const auth = require('../middleware/auth');
const router = express.Router();

// Get all imagery requests
router.get('/', auth, async (req, res) => {
    try {
        const requests = await ImageryRequest.find()
            .populate('User_ID', 'Name User_ID Organisation')
            .populate('S_ID', 'S_Name Type Operator')
            .populate('Task_ID', 'T_ID Type Description')
            .sort({ createdAt: -1 });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create imagery request
router.post('/', auth, async (req, res) => {
    try {
        const { S_ID, Task_ID, AOI, Start, End } = req.body;
        
        const request = new ImageryRequest({
            User_ID: req.user._id,
            S_ID,
            Task_ID,
            AOI,
            Start,
            End
        });

        await request.save();
        await request.populate(['User_ID', 'S_ID', 'Task_ID']);
        
        res.status(201).json(request);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update request status
router.put('/:id', auth, async (req, res) => {
    try {
        const request = await ImageryRequest.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        ).populate(['User_ID', 'S_ID', 'Task_ID']);
        
        if (!request) {
            return res.status(404).json({ message: 'Request not found' });
        }
        
        res.json(request);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Delete request
router.delete('/:id', auth, async (req, res) => {
    try {
        const request = await ImageryRequest.findByIdAndDelete(req.params.id);
        
        if (!request) {
            return res.status(404).json({ message: 'Request not found' });
        }
        
        res.json({ message: 'Request deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;