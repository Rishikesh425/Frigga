const mongoose = require("mongoose");

const applicantSchema = new mongoose.Schema({
    id:{
        type: String,
        required: true,
    },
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
    phone: {
        type: String,
        trim: true,
        default: ""
    },
    linkedin: {
        type: String
    },
    role:{
        type: String,
        required: true,
    },
    source:{
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['New', 'Inprogress', 'To Be Scheduled', 'Move To Next Round', 'Hold', 'Offered', 'Rejected'],
        default: 'New'
    },
    experience:{
        type: String,
        required: true,
        trim: true
    },
    dateOfApplication:{
        type: Date,
        default: Date.now,
    },
    isArchived: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model("Applicant", applicantSchema);
