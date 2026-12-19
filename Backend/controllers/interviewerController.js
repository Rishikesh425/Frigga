const Interviewer = require('../models/interviewer');
const handleControllerError = require('../utils/handleError');

// Create a new interviewer
exports.createInterviewer = async (req, res) => {
    try {

        const newInterviewer = await Interviewer.create(req.body);

        res.status(201).json(newInterviewer);

    } catch (error) {
        return handleControllerError(res, 'Error creating interviewer', error);
    }
};

// Get all interviewers
exports.getInterviewers = async (req, res) => {
    try {

        const interviewers = await Interviewer.find();

        res.status(200).json(interviewers);

    } catch (error) {
        return handleControllerError(res, 'Error fetching interviewers', error);
    }
};

// Update an interviewer by ID
exports.updateInterviewer = async (req, res) => {

    try {

        const interviewer = await Interviewer.findByIdAndUpdate(

            req.params.id,
            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!interviewer) {

            return res.status(404).json({
                message: 'Interviewer not found'
            });

        }

        res.status(200).json(interviewer);

    } catch (error) {
        return handleControllerError(res, 'Error updating interviewer', error);
    }

};

// Delete an interviewer by ID
exports.deleteInterviewer = async (req, res) => {

    try {

        const interviewer = await Interviewer.findByIdAndDelete(
            req.params.id
        );

        if (!interviewer) {

            return res.status(404).json({
                message: 'Interviewer not found'
            });

        }

        res.status(200).json({
            message: 'Interviewer deleted successfully'
        });

    } catch (error) {
        return handleControllerError(res, 'Error deleting interviewer', error);
    }

};

// Get an interviewer by ID
exports.getInterviewerById = async (req, res) => {

    try {

        const interviewer = await Interviewer.findById(req.params.id);

        if (!interviewer) {
            return res.status(404).json({
                message: "Interviewer not found"
            });
        }

        res.status(200).json(interviewer);

    } catch (error) {
        return handleControllerError(res, 'Error fetching interviewer', error);
    }

};

