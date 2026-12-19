/**
 * Middleware for unmatched routes (404).
 */
const notFoundHandler = (req, res) => {
	res.status(404).json({
		message: `Route not found: ${req.method} ${req.originalUrl}`,
	});
};

/**
 * Global Express error-handling middleware.
 */
const errorHandler = (err, req, res, next) => {
	if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
		return res.status(400).json({
			message: 'Invalid JSON payload',
			error: err.message,
		});
	}

	const statusCode = err.statusCode || 500;
	res.status(statusCode).json({
		message: err.message || 'Internal server error',
	});
};

module.exports = {
	notFoundHandler,
	errorHandler,
};
