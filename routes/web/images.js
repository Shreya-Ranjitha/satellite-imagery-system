const express = require('express');
const auth = require('../../middleware/auth');
const router = express.Router();

// You'll need to create/adjust the Image model
// const Image = require('../../models/Image');

// Images list page
router.get('/', auth, async (req, res) => {
    try {
        // Placeholder - replace with your actual Image model
        const images = []; // await Image.find().populate('uploadedBy', 'Name').sort({ createdAt: -1 });
        res.render('images/index', { 
            images,
            user: req.user,
            title: 'Satellite Images',
            currentPage: 'images'
        });
    } catch (error) {
        console.error('Error fetching images:', error);
        res.status(500).render('error', { 
            message: 'Failed to load images',
            error: error.message 
        });
    }
});

// Individual image view
router.get('/:id', auth, async (req, res) => {
    try {
        // Placeholder - replace with your actual Image model
        const image = null; // await Image.findById(req.params.id).populate('uploadedBy', 'Name Email');
        if (!image) {
            return res.status(404).render('error', { 
                message: 'Image not found' 
            });
        }
        res.render('images/detail', { 
            image,
            user: req.user,
            title: `Image Details`,
            currentPage: 'images'
        });
    } catch (error) {
        console.error('Error fetching image:', error);
        res.status(500).render('error', { 
            message: 'Failed to load image',
            error: error.message 
        });
    }
});
module.exports = router;