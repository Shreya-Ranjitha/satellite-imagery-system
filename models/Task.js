const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    T_ID: {
        type: String,
        unique: true,
        required: true
    },
    Type: {
        type: String,
        enum: ['surveillance', 'mapping', 'monitoring', 'analysis', 'emergency'],
        required: true
    },
    Status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed', 'cancelled'],
        default: 'pending'
    },
    Assigned_To: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    Comp_Date: {
        type: Date
    },
    Description: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

// Generate T_ID before saving
taskSchema.pre('save', async function(next) {
    if (!this.T_ID) {
        const count = await mongoose.model('Task').countDocuments();
        this.T_ID = `TSK${String(count + 1).padStart(4, '0')}`;
    }
    next();
});

module.exports = mongoose.model('Task', taskSchema);