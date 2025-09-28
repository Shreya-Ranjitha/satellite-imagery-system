const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
    Image_ID: {
        type: String,
        unique: true,
        required: true
    },
    R_ID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'AnalysisReport',
        required: true
    },
    File_Path: {
        type: String,
        required: true
    },
    Cap_Date: {
        type: Date,
        required: true
    },
    Size: {
        type: Number,
        required: true
    },
    Format: {
        type: String,
        enum: ['jpg', 'png', 'tiff', 'raw'],
        required: true
    },
    Task_ID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Task',
        required: true
    },
    Satellite_ID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Satellite',
        required: true
    }
}, {
    timestamps: true
});

// Generate Image_ID before saving
imageSchema.pre('save', async function(next) {
    if (!this.Image_ID) {
        const count = await mongoose.model('Image').countDocuments();
        this.Image_ID = `IMG${String(count + 1).padStart(4, '0')}`;
    }
    next();
});

module.exports = mongoose.model('Image', imageSchema);