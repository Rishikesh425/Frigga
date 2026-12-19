/**
 * Maps Mongoose and application errors to appropriate HTTP status codes
 * so controllers avoid returning 500 for client input errors.
 */
const handleControllerError = (res, contextMessage, error) => {
	if (error?.name === 'ValidationError' || error?.name === 'CastError') {
		return res.status(400).json({
			message: contextMessage,
			error: error.message,
		});
	}

	if (error?.code === 11000) {
		return res.status(409).json({
			message: `${contextMessage}: duplicate value`,
			error: error.message,
		});
	}

	return res.status(500).json({
		message: contextMessage,
		error: error?.message || 'Internal server error',
	});
};

module.exports = handleControllerError;
