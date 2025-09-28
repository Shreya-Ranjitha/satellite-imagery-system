const express = require('express');
const auth = require('../../middleware/auth');
const router = express.Router();

// You'll need to create the Request model
// const Request = require('../../models/Request');

// Requests list page
router.get('/', auth, async (req, res) => {
    try {
        // Placeholder - replace with your actual Request model
        const requests = []; // await Request.find().populate('requestedBy', 'Name Email').sort({ createdAt: -1 });
        res.render('requests/index', { 
            requests,
            user: req.user,
            title: 'Image Requests',
            currentPage: 'requests'
        });
    } catch (error) {
        console.error('Error fetching requests:', error);
        res.status(500).render('error', { 
            message: 'Failed to load requests',
            error: error.message 
        });
    }
});

// Individual request view
router.get('/:id', auth, async (req, res) => {
    try {
        // Placeholder - replace with your actual Request model
        const request = null; // await Request.findById(req.params.id).populate('requestedBy', 'Name Email');
        if (!request) {
            return res.status(404).render('error', { 
                message: 'Request not found' 
            });
        }
        res.render('requests/detail', { 
            request,
            user: req.user,
            title: `Request Details`,
            currentPage: 'requests'
        });
    } catch (error) {
        console.error('Error fetching request:', error);
        res.status(500).render('error', { 
            message: 'Failed to load request',
            error: error.message 
        });
    }
});

// Create request form
router.get('/create', auth, async (req, res) => {
    try {
        res.render('requests/create', {
            user: req.user,
            title: 'Create New Request',
            currentPage: 'requests'
        });
    } catch (error) {
        res.status(500).render('error', { 
            message: 'Failed to load create form',
            error: error.message 
        });
    }
});

module.exports = router;