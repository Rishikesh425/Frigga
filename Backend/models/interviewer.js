const mongoose = require('mongoose');

const interviewerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    },
    role:{
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['Available', 'Assigned'],
        default: 'Available'
    },
}, {
    timestamps: true
});

module.exports = mongoose.model('Interviewer', interviewerSchema);