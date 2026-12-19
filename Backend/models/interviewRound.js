const mongoose = require('mongoose');

const interviewRoundSchema = new mongoose.Schema({

    applicant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Applicant',
        required: true
    },

    interviewer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Interviewer',
        required: true
    },

    roundNumber: {
        type: Number,
        required: true
    },

    roundName: {
        type: String,
        required: true
    },

    status: {
        type: String,

        enum: [
            'Scheduled',
            'Completed',
            'Passed',
            'Hold',
            'Offered',
            'Rejected'
        ],

        default: 'Scheduled'
    },

    feedback: {
        type: String,
        trim: true,
        default: ''
    },

    scheduledAt: {
        type: Date
    }

}, {
    timestamps: true
});


module.exports = mongoose.model(
    'InterviewRound',
    interviewRoundSchema
);
