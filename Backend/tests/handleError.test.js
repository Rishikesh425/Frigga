const test = require('node:test');
const assert = require('node:assert/strict');
const handleControllerError = require('../utils/handleError');
const { notFoundHandler, errorHandler } = require('../middleware/errorHandler');

const createMockRes = () => {
	const res = {
		statusCode: null,
		body: null,
		status(code) {
			this.statusCode = code;
			return this;
		},
		json(payload) {
			this.body = payload;
			return this;
		},
	};
	return res;
};

test('handleControllerError returns 400 for Mongoose ValidationError', () => {
	const res = createMockRes();
	const err = new Error('Path `name` is required.');
	err.name = 'ValidationError';

	handleControllerError(res, 'Error creating applicant', err);

	assert.equal(res.statusCode, 400);
	assert.equal(res.body.message, 'Error creating applicant');
});

test('handleControllerError returns 400 for Mongoose CastError', () => {
	const res = createMockRes();
	const err = new Error('Cast to ObjectId failed');
	err.name = 'CastError';

	handleControllerError(res, 'Error fetching applicant', err);

	assert.equal(res.statusCode, 400);
	assert.equal(res.body.message, 'Error fetching applicant');
});

test('handleControllerError returns 409 for duplicate key error', () => {
	const res = createMockRes();
	const err = new Error('E11000 duplicate key error');
	err.code = 11000;

	handleControllerError(res, 'Error creating applicant', err);

	assert.equal(res.statusCode, 409);
	assert.match(res.body.message, /duplicate value/);
});

test('handleControllerError returns 500 for unexpected errors', () => {
	const res = createMockRes();
	const err = new Error('Database timeout');

	handleControllerError(res, 'Error fetching applicants', err);

	assert.equal(res.statusCode, 500);
	assert.equal(res.body.error, 'Database timeout');
});

test('notFoundHandler returns 404 with method and URL', () => {
	const res = createMockRes();
	const req = { method: 'GET', originalUrl: '/unknown-route' };

	notFoundHandler(req, res);

	assert.equal(res.statusCode, 404);
	assert.equal(res.body.message, 'Route not found: GET /unknown-route');
});

test('errorHandler returns 400 for malformed JSON SyntaxError', () => {
	const res = createMockRes();
	const err = new SyntaxError('Unexpected token');
	err.status = 400;
	err.body = '{bad json';

	errorHandler(err, {}, res, () => {});

	assert.equal(res.statusCode, 400);
	assert.equal(res.body.message, 'Invalid JSON payload');
});
