const express = require('express');
const cors = require('cors');
const applicantRoutes = require('./routes/applicantRoutes');
const interviewerRoutes = require('./routes/interviewerRoutes');
const interviewRoundRoutes = require('./routes/interviewRoundRoutes');
const interviewTypeRoutes = require('./routes/interviewTypeRoutes');
const roleRoutes = require('./routes/roleRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
	res.send('Backend Running');
});

app.get('/health', (req, res) => {
	res.status(200).json({ status: 'ok', service: 'job-portal-tracker-api' });
});

app.use('/applicants', applicantRoutes);
app.use('/interviewers', interviewerRoutes);
app.use('/interview-rounds', interviewRoundRoutes);
app.use('/interview-types', interviewTypeRoutes);
app.use('/roles', roleRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
