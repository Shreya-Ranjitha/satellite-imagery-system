const mongoose = require('mongoose');

const imageryRequestSchema = new mongoose.Schema({
    R_ID: {
        type: String,
        unique: true,
        required: true
    },
    User_ID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    S_ID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Satellite',
        required: true
    },
    Task_ID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Task',
        required: true
    },
    Status: {
        type: String,
        enum: ['pending', 'approved', 'in-progress', 'completed', 'rejected'],
        default: 'pending'
    },
    AOI: {
        type: {
            type: String,
            enum: ['Polygon'],
            required: true
        },
        coordinates: {
            type: [[[Number]]],
            required: true
        }
    },
    Start: {
        type: Date,
        required: true
    },
    End: {
        type: Date,
        required: true
    }
}, {
    timestamps: true
});

// Generate R_ID before saving
imageryRequestSchema.pre('save', async function(next) {
    if (!this.R_ID) {
        const count = await mongoose.model('ImageryRequest').countDocuments();
        this.R_ID = `REQ${String(count + 1).padStart(4, '0')}`;
    }
    next();
});

module.exports = mongoose.model('ImageryRequest', imageryRequestSchema);