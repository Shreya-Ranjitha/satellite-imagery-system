const mongoose = require('mongoose');

const satelliteSchema = new mongoose.Schema({
    S_ID: {
        type: String,
        unique: true,
        required: true
    },
    S_Name: {
        type: String,
        required: true,
        trim: true
    },
    Type: {
        type: String,
        enum: ['optical', 'radar', 'thermal', 'multispectral'],
        required: true
    },
    Operator: {
        type: String,
        required: true,
        trim: true
    },
    Resolution: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});

// Generate S_ID before saving
satelliteSchema.pre('save', async function(next) {
    if (!this.S_ID) {
        const count = await mongoose.model('Satellite').countDocuments();
        this.S_ID = `SAT${String(count + 1).padStart(4, '0')}`;
    }
    next();
});

module.exports = mongoose.model('Satellite', satelliteSchema);