const InterviewType = require('../models/interviewType');
const handleControllerError = require('../utils/handleError');

// Create a new interview type
exports.createInterviewType = async (req, res) => {
	try {
		const interviewType = await InterviewType.create(req.body);
		res.status(201).json(interviewType);
	} catch (error) {
		return handleControllerError(res, 'Error creating interview type', error);
	}
};

// Get all interview types
exports.getInterviewTypes = async (req, res) => {
	try {
		const interviewTypes = await InterviewType.find();
		res.status(200).json(interviewTypes);
	} catch (error) {
		return handleControllerError(res, 'Error fetching interview types', error);
	}
};

// Get a single interview type by ID
exports.getInterviewTypeById = async (req, res) => {
	try {
		const interviewType = await InterviewType.findById(req.params.id);

		if (!interviewType) {
			return res.status(404).json({
				message: 'Interview type not found',
			});
		}

		res.status(200).json(interviewType);
	} catch (error) {
		return handleControllerError(res, 'Error fetching interview type', error);
	}
};

// Update an interview type by ID
exports.updateInterviewType = async (req, res) => {
	try {
		const interviewType = await InterviewType.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true,
		});

		if (!interviewType) {
			return res.status(404).json({
				message: 'Interview type not found',
			});
		}

		res.status(200).json(interviewType);
	} catch (error) {
		return handleControllerError(res, 'Error updating interview type', error);
	}
};

// Delete an interview type by ID
exports.deleteInterviewType = async (req, res) => {
	try {
		const interviewType = await InterviewType.findByIdAndDelete(req.params.id);

		if (!interviewType) {
			return res.status(404).json({
				message: 'Interview type not found',
			});
		}

		res.status(200).json({
			message: 'Interview type deleted successfully',
		});
	} catch (error) {
		return handleControllerError(res, 'Error deleting interview type', error);
	}
};