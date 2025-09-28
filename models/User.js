const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    User_ID: {
        type: String,
        unique: true,
        required: true
    },
    Name: {
        type: String,
        required: true,
        trim: true
    },
    Email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    Password: {
        type: String,
        required: true,
        minlength: 6
    },
    Role: {
        type: String,
        enum: ['admin', 'analyst', 'operator', 'user'],
        default: 'user'
    },
    Organisation: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true
});

// Generate User_ID before validation
userSchema.pre('validate', async function(next) {
    try {
        if (!this.User_ID) {
            const count = await mongoose.model('User').countDocuments();
            this.User_ID = `USR${String(count + 1).padStart(4, '0')}`;
        }
        next();
    } catch (err) {
        next(err);
    }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
    try {
        if (this.isModified('Password')) {
            const salt = await bcrypt.genSalt(10);
            this.Password = await bcrypt.hash(this.Password, salt);
        }
        next();
    } catch (err) {
        next(err);
    }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.Password);
};

module.exports = mongoose.model('User', userSchema);


