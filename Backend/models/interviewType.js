const mongoose = require('mongoose');

const interviewTypeSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
		},
		type: {
			type: String,
			required: true,
			trim: true,
		},
		duration: {
			type: Number,
			required: true,
			min: 1,
		},
	},
	{
		timestamps: true,
	},
);

module.exports = mongoose.model('InterviewType', interviewTypeSchema);