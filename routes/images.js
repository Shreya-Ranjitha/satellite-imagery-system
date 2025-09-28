// routes/images.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const Image = require('../models/Image');
const auth = require('../middleware/auth');
const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/uploads/');
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 100 * 1024 * 1024 // 100MB limit
    },
    fileFilter: function (req, file, cb) {
        const allowedTypes = /jpeg|jpg|png|tiff|tif/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only image files are allowed'));
        }
    }
});

// Get all images
router.get('/', auth, async (req, res) => {
    try {
        const images = await Image.find()
            .populate('R_ID', 'Summary')
            .populate('Task_ID', 'T_ID Type Description')
            .populate('Satellite_ID', 'S_Name Type');
        res.json(images);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Upload image
router.post('/', auth, upload.single('image'), async (req, res) => {
    try {
        const { R_ID, Task_ID, Satellite_ID, Cap_Date } = req.body;
        
        if (!req.file) {
            return res.status(400).json({ message: 'No image file uploaded' });
        }

        const image = new Image({
            R_ID,
            Task_ID,
            Satellite_ID,
            File_Path: req.file.path,
            Cap_Date: Cap_Date || new Date(),
            Size: req.file.size,
            Format: path.extname(req.file.originalname).substring(1).toLowerCase()
        });

        await image.save();
        await image.populate(['R_ID', 'Task_ID', 'Satellite_ID']);
        
        res.status(201).json(image);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Delete image
router.delete('/:id', auth, async (req, res) => {
    try {
        const image = await Image.findByIdAndDelete(req.params.id);
        
        if (!image) {
            return res.status(404).json({ message: 'Image not found' });
        }
        
        // Delete physical file
        const fs = require('fs');
        if (fs.existsSync(image.File_Path)) {
            fs.unlinkSync(image.File_Path);
        }
        
        res.json({ message: 'Image deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;