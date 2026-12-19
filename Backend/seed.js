require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Role = require('./models/role');
const InterviewType = require('./models/interviewType');
const Interviewer = require('./models/interviewer');
const Applicant = require('./models/applicant');
const InterviewRound = require('./models/interviewRound');

const seedDatabase = async () => {
	await connectDB();

	await Promise.all([
		InterviewRound.deleteMany({}),
		Applicant.deleteMany({}),
		Interviewer.deleteMany({}),
		InterviewType.deleteMany({}),
		Role.deleteMany({}),
	]);

	const roles = await Role.insertMany([
		{
			name: 'Full Stack Developer',
			type: 'Engineering',
			hasOpening: true,
			totalRounds: 3,
			roundPlan: [
				{ roundNumber: 1, roundName: 'Technical Screening' },
				{ roundNumber: 2, roundName: 'System Design & Architecture' },
				{ roundNumber: 3, roundName: 'HR & Culture Fit' },
			],
		},
		{
			name: 'Backend Engineer',
			type: 'Engineering',
			hasOpening: true,
			totalRounds: 3,
			roundPlan: [
				{ roundNumber: 1, roundName: 'Technical Screening' },
				{ roundNumber: 2, roundName: 'System Design & Architecture' },
				{ roundNumber: 3, roundName: 'HR & Culture Fit' },
			],
		},
		{
			name: 'Frontend Engineer',
			type: 'Engineering',
			hasOpening: true,
			totalRounds: 3,
			roundPlan: [
				{ roundNumber: 1, roundName: 'Technical Screening' },
				{ roundNumber: 2, roundName: 'System Design & Architecture' },
				{ roundNumber: 3, roundName: 'HR & Culture Fit' },
			],
		},
		{
			name: 'DevOps Intern',
			type: 'Infrastructure',
			hasOpening: true,
			totalRounds: 2,
			roundPlan: [
				{ roundNumber: 1, roundName: 'Technical Screening' },
				{ roundNumber: 2, roundName: 'HR & Culture Fit' },
			],
		},
		{
			name: 'QA Automation Engineer',
			type: 'Quality',
			hasOpening: false,
			totalRounds: 2,
			roundPlan: [
				{ roundNumber: 1, roundName: 'Technical Screening' },
				{ roundNumber: 2, roundName: 'HR & Culture Fit' },
			],
		},
	]);

	const interviewTypes = await InterviewType.insertMany([
		{ name: 'Technical Screening', type: 'Technical', duration: 45 },
		{ name: 'System Design & Architecture', type: 'Technical', duration: 60 },
		{ name: 'HR & Culture Fit', type: 'HR', duration: 30 },
	]);

	const interviewers = await Interviewer.insertMany([
		{ name: 'Ananya Sharma', email: 'ananya.sharma@company.com', role: 'Full Stack Developer', status: 'Available' },
		{ name: 'Vikram Nair', email: 'vikram.nair@company.com', role: 'Backend Engineer', status: 'Assigned' },
		{ name: 'Priya Menon', email: 'priya.menon@company.com', role: 'Frontend Engineer', status: 'Available' },
		{ name: 'Karthik Rao', email: 'karthik.rao@company.com', role: 'DevOps Intern', status: 'Available' },
	]);

	const applicants = await Applicant.insertMany([
		{
			id: 'APP-101',
			name: 'Aarav Mehta',
			email: 'aarav.mehta@example.com',
			phone: '+91 98765 43210',
			linkedin: 'https://linkedin.com/in/aarav-mehta',
			role: 'Full Stack Developer',
			source: 'LinkedIn',
			status: 'Inprogress',
			experience: '2 years',
			isArchived: false,
		},
		{
			id: 'APP-102',
			name: 'Sneha Kulkarni',
			email: 'sneha.kulkarni@example.com',
			phone: '+91 98201 11223',
			linkedin: 'https://linkedin.com/in/sneha-kulkarni',
			role: 'Backend Engineer',
			source: 'Referral',
			status: 'To Be Scheduled',
			experience: '3 years',
			isArchived: false,
		},
		{
			id: 'APP-103',
			name: 'Rohan Verma',
			email: 'rohan.verma@example.com',
			phone: '+91 99100 55443',
			linkedin: 'https://linkedin.com/in/rohan-verma',
			role: 'Frontend Engineer',
			source: 'Direct',
			status: 'Offered',
			experience: '4 years',
			isArchived: false,
		},
		{
			id: 'APP-104',
			name: 'Divya Iyer',
			email: 'divya.iyer@example.com',
			phone: '+91 97400 88991',
			linkedin: 'https://linkedin.com/in/divya-iyer',
			role: 'DevOps Intern',
			source: 'Direct',
			status: 'New',
			experience: '0 years',
			isArchived: false,
		},
		{
			id: 'APP-105',
			name: 'Siddharth Joshi',
			email: 'siddharth.joshi@example.com',
			phone: '+91 96500 33221',
			linkedin: 'https://linkedin.com/in/siddharth-joshi',
			role: 'Full Stack Developer',
			source: '3rd Party',
			status: 'Hold',
			experience: '2 years',
			isArchived: false,
		},
		{
			id: 'APP-106',
			name: 'Neha Kapoor',
			email: 'neha.kapoor@example.com',
			phone: '+91 98111 77665',
			linkedin: 'https://linkedin.com/in/neha-kapoor',
			role: 'QA Automation Engineer',
			source: 'LinkedIn',
			status: 'Rejected',
			experience: '1 year',
			isArchived: true,
		},
	]);

	const now = Date.now();
	const hour = 60 * 60 * 1000;

	const rounds = await InterviewRound.insertMany([
		{
			applicant: applicants[0]._id,
			interviewer: interviewers[0]._id,
			roundNumber: 1,
			roundName: 'Technical Screening',
			status: 'Passed',
			feedback: 'Strong React and Express fundamentals.',
			scheduledAt: new Date(now - 24 * hour),
		},
		{
			applicant: applicants[0]._id,
			interviewer: interviewers[1]._id,
			roundNumber: 2,
			roundName: 'System Design & Architecture',
			status: 'Scheduled',
			feedback: '',
			scheduledAt: new Date(now - 1 * hour),
		},
		{
			applicant: applicants[1]._id,
			interviewer: interviewers[1]._id,
			roundNumber: 1,
			roundName: 'Technical Screening',
			status: 'Passed',
			feedback: 'Good MongoDB indexing and API design answers.',
			scheduledAt: new Date(now - 48 * hour),
		},
		{
			applicant: applicants[2]._id,
			interviewer: interviewers[2]._id,
			roundNumber: 1,
			roundName: 'Technical Screening',
			status: 'Passed',
			feedback: 'Excellent UI architecture skills.',
			scheduledAt: new Date(now - 96 * hour),
		},
		{
			applicant: applicants[2]._id,
			interviewer: interviewers[0]._id,
			roundNumber: 2,
			roundName: 'System Design & Architecture',
			status: 'Passed',
			feedback: 'Clean component decomposition and state management.',
			scheduledAt: new Date(now - 72 * hour),
		},
		{
			applicant: applicants[2]._id,
			interviewer: interviewers[3]._id,
			roundNumber: 3,
			roundName: 'HR & Culture Fit',
			status: 'Offered',
			feedback: 'Great culture fit; offer extended.',
			scheduledAt: new Date(now - 24 * hour),
		},
		{
			applicant: applicants[4]._id,
			interviewer: interviewers[0]._id,
			roundNumber: 1,
			roundName: 'Technical Screening',
			status: 'Hold',
			feedback: 'Needs another review on async Node patterns.',
			scheduledAt: new Date(now - 36 * hour),
		},
		{
			applicant: applicants[5]._id,
			interviewer: interviewers[2]._id,
			roundNumber: 1,
			roundName: 'Technical Screening',
			status: 'Rejected',
			feedback: 'Did not meet automation framework requirements.',
			scheduledAt: new Date(now - 120 * hour),
		},
	]);

	console.log(
		`Seeded ${roles.length} roles, ${interviewTypes.length} interview types, ${interviewers.length} interviewers, ${applicants.length} applicants, and ${rounds.length} interview rounds.`
	);
	await mongoose.connection.close();
};

seedDatabase().catch(async (error) => {
	console.error('Error seeding database:', error);
	await mongoose.connection.close();
	process.exit(1);
});
