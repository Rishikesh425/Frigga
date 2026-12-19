const assert = require('node:assert/strict');
const http = require('node:http');
const { describe, it, before, after } = require('node:test');
const app = require('../app.js');

describe('Health check and unknown routes', () => {
	let server;
	let port;

	before(() => {
		// Start the Express app on an ephemeral port (0 = OS assigns a free port)
		server = app.listen(0);
		port = server.address().port;
	});

	after(() => {
		server.close();
	});

	it('GET /health returns 200 JSON', () => {
		return new Promise((resolve, reject) => {
			http.get(`http://localhost:${port}/health`, (res) => {
				let data = '';
				res.on('data', (chunk) => (data += chunk));
				res.on('end', () => {
					try {
						assert.equal(res.statusCode, 200);
						assert.equal(res.headers['content-type'], 'application/json; charset=utf-8');
						const body = JSON.parse(data);
						assert.ok(body.status);
						assert.ok(body.service);
						resolve();
					} catch (err) {
						reject(err);
					}
				});
			});
		});
	});

	it('unknown route returns 404 JSON', () => {
		return new Promise((resolve, reject) => {
			http.get(`http://localhost:${port}/unknown-route`, (res) => {
				let data = '';
				res.on('data', (chunk) => (data += chunk));
				res.on('end', () => {
					try {
						assert.equal(res.statusCode, 404);
						assert.equal(res.headers['content-type'], 'application/json; charset=utf-8');
						const body = JSON.parse(data);
						assert.equal(body.message, 'Route not found: GET /unknown-route');
						resolve();
					} catch (err) {
						reject(err);
					}
				});
			});
		});
	});
});