const mongoose = require('mongoose');

const analysisReportSchema = new mongoose.Schema({
    R_ID: {
        type: String,
        unique: true,
        required: true
    },
    T_ID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Task',
        required: true
    },
    Gen_By: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    Gen_Date: {
        type: Date,
        default: Date.now
    },
    File: {
        type: String,
        required: true
    },
    Summary: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

// Generate R_ID before saving
analysisReportSchema.pre('save', async function(next) {
    if (!this.R_ID) {
        const count = await mongoose.model('AnalysisReport').countDocuments();
        this.R_ID = `RPT${String(count + 1).padStart(4, '0')}`;
    }
    next();
});

module.exports = mongoose.model('AnalysisReport', analysisReportSchema);