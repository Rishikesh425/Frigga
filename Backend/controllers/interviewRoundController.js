const InterviewRound = require('../models/interviewRound');
const Applicant = require('../models/applicant');
const Interviewer = require('../models/interviewer');
const InterviewType = require('../models/interviewType');
const Role = require('../models/role');
const handleControllerError = require('../utils/handleError');

const DEFAULT_FINAL_ROUND_NUMBER = 3;
const LOCKED_ROUND_STATUSES = ['completed', 'passed', 'offered', 'rejected'];

const escapeRegExp = (value) => String(value || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const getFinalRoundNumberForApplicant = async (applicantRef) => {
	const applicantId = applicantRef?._id || applicantRef;
	if (!applicantId) return DEFAULT_FINAL_ROUND_NUMBER;

	const applicant = await Applicant.findById(applicantId).select('role');
	if (!applicant?.role) return DEFAULT_FINAL_ROUND_NUMBER;

	const role = await Role.findOne({
		name: new RegExp(`^${escapeRegExp(applicant.role)}$`, 'i'),
	}).select('totalRounds');

	return role?.totalRounds || DEFAULT_FINAL_ROUND_NUMBER;
};

const isLockedRoundStatus = (status) => LOCKED_ROUND_STATUSES.includes(String(status || '').toLowerCase());

const formatSchedule = (value) => {
	const parsedDate = new Date(value);

	if (Number.isNaN(parsedDate.getTime())) return 'the scheduled time';

	return parsedDate.toLocaleString('en-IN', {
		day: '2-digit',
		month: '2-digit',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
	});
};

const getRoundDuration = async (roundName) => {
	const interviewType = await InterviewType.findOne({ name: roundName });

	return interviewType?.duration;
};

const getScheduledConflictMessage = async (round, conflictOwner) => {
	const duration = await getRoundDuration(round.roundName);
	const scheduleText = formatSchedule(round.scheduledAt);
	const durationText = duration ? ` for ${duration} minutes` : '';

	return `A round has already been created for this ${conflictOwner}. It starts at ${scheduleText}${durationText}. Please complete or update that round before creating another one.`;
};

//get the status of the applicant based on the round status
const getApplicantStatusFromRound = (round, finalRoundNumber = DEFAULT_FINAL_ROUND_NUMBER) => {
	const normalizedStatus = String(round.status || '').toLowerCase();

	if (normalizedStatus === 'rejected') {
		return 'Rejected';
	}

	if (normalizedStatus === 'hold') {
		return 'Hold';
	}

	if (normalizedStatus === 'offered' || normalizedStatus === 'completed') {
		return round.roundNumber >= finalRoundNumber ? 'Offered' : 'To Be Scheduled';
	}

	if (normalizedStatus === 'passed') {
		return 'To Be Scheduled';
	}

	return 'Inprogress';
};

// set the status of the applicant and interviewer when a round is scheduled
const setScheduledParticipantStatuses = async (round) => {
	const scheduledTime = round.scheduledAt ? new Date(round.scheduledAt) : null;
	const nowMs = Date.now();

	let targetApplicantStatus = 'Inprogress';
	if (scheduledTime && !isNaN(scheduledTime.getTime())) {
		if (scheduledTime.getTime() > nowMs) {
			targetApplicantStatus = 'To Be Scheduled';
		}
	}

	await Promise.all([
		Applicant.findByIdAndUpdate(round.applicant, { status: targetApplicantStatus }),
		Interviewer.findByIdAndUpdate(round.interviewer, { status: 'Assigned' }),
	]);
};

// sync the status of the applicant and interviewer based on the round status
const syncRoundParticipantStatuses = async (round) => {
	const normalizedStatus = String(round.status || '').toLowerCase();

	if (normalizedStatus === 'scheduled') {
		const scheduledTime = round.scheduledAt ? new Date(round.scheduledAt) : null;
		const nowMs = Date.now();

		if (scheduledTime && !isNaN(scheduledTime.getTime()) && scheduledTime.getTime() > nowMs) {
			await Promise.all([
				Applicant.findByIdAndUpdate(round.applicant, { status: 'To Be Scheduled' }),
				Interviewer.findByIdAndUpdate(round.interviewer, { status: 'Assigned' }),
			]);
			return;
		}

		await setScheduledParticipantStatuses(round);
		return;
	}

	const finalRoundNumber = await getFinalRoundNumberForApplicant(round.applicant);

	await Applicant.findByIdAndUpdate(round.applicant, {
		status: getApplicantStatusFromRound(round, finalRoundNumber),
	});

	await Interviewer.findByIdAndUpdate(round.interviewer, { status: 'Available' });
};

//sync the status of the applicant and interviewer for all scheduled rounds
const syncScheduledRounds = async (rounds) => {
	const nowMs = Date.now();

	const updatePromises = rounds.map(async (round) => {
		if (round.status !== 'Scheduled') return;

		const applicantId = round.applicant?._id || round.applicant;
		const interviewerId = round.interviewer?._id || round.interviewer;
		const scheduledTime = round.scheduledAt ? new Date(round.scheduledAt) : null;

		if (scheduledTime && !isNaN(scheduledTime.getTime())) {
			const scheduledMs = scheduledTime.getTime();

			if (scheduledMs > nowMs) {
				await Promise.all([
					applicantId ? Applicant.findByIdAndUpdate(applicantId, { status: 'To Be Scheduled' }) : null,
					interviewerId ? Interviewer.findByIdAndUpdate(interviewerId, { status: 'Assigned' }) : null,
				]);
			} else {
				await Promise.all([
					applicantId ? Applicant.findByIdAndUpdate(applicantId, { status: 'Inprogress' }) : null,
					interviewerId ? Interviewer.findByIdAndUpdate(interviewerId, { status: 'Assigned' }) : null,
				]);
			}
		} else if (interviewerId) {
			await Interviewer.findByIdAndUpdate(interviewerId, { status: 'Assigned' });
		}
	});

	await Promise.all(updatePromises);

	// Reconcile interviewer statuses so anyone without an active Scheduled round is Available
	const activeInterviewerIds = [
		...new Set(
			rounds
				.filter((round) => round.status === 'Scheduled' && round.interviewer)
				.map((round) => String(round.interviewer?._id || round.interviewer))
		),
	];

	await Promise.all([
		activeInterviewerIds.length > 0
			? Interviewer.updateMany({ _id: { $in: activeInterviewerIds } }, { status: 'Assigned' })
			: null,
		Interviewer.updateMany({ _id: { $nin: activeInterviewerIds }, status: 'Assigned' }, { status: 'Available' }),
	]);
};

// Create a new interview round
exports.createInterviewRound = async (req, res) => {
	try {
		const finalRoundNumber = await getFinalRoundNumberForApplicant(req.body.applicant);
		if (Number(req.body.roundNumber) > finalRoundNumber) {
			return res.status(400).json({
				message: `This role only has ${finalRoundNumber} round(s). Cannot schedule round ${req.body.roundNumber}.`,
			});
		}

		const applicantInterviewerScheduledConflict = await InterviewRound.findOne({
			applicant: req.body.applicant,
			interviewer: req.body.interviewer,
			status: 'Scheduled',
		});

		if (applicantInterviewerScheduledConflict) {
			return res.status(400).json({
				message: await getScheduledConflictMessage(applicantInterviewerScheduledConflict, 'applicant and interviewer'),
			});
		}

		const applicantScheduledConflict = await InterviewRound.findOne({
			applicant: req.body.applicant,
			status: 'Scheduled',
		});

		if (applicantScheduledConflict) {
			return res.status(400).json({
				message: await getScheduledConflictMessage(applicantScheduledConflict, 'applicant'),
			});
		}

		const interviewerScheduledConflict = await InterviewRound.findOne({
			interviewer: req.body.interviewer,
			status: 'Scheduled',
		});

		if (interviewerScheduledConflict) {
			return res.status(400).json({
				message: await getScheduledConflictMessage(interviewerScheduledConflict, 'interviewer'),
			});
		}

		const round = await InterviewRound.create(req.body);
		await syncRoundParticipantStatuses(round);

		res.status(201).json(round);
	} catch (error) {
		return handleControllerError(res, 'Error creating interview round', error);
	}
};

// Get all interview rounds
exports.getInterviewRounds = async (req, res) => {
	try {
		const rounds = await InterviewRound.find().populate('applicant').populate('interviewer');

		await syncScheduledRounds(rounds);

		const refreshedRounds = await InterviewRound.find().populate('applicant').populate('interviewer');

		res.status(200).json(refreshedRounds);
	} catch (error) {
		return handleControllerError(res, 'Error fetching interview rounds', error);
	}
};

// update an interview round by ID
exports.updateInterviewRound = async (req, res) => {
	try {
		const existingRound = await InterviewRound.findById(req.params.id);

		if (!existingRound) {
			return res.status(404).json({
				message: 'Interview round not found',
			});
		}

		if (isLockedRoundStatus(existingRound.status)) {
			return res.status(400).json({
				message: 'This interview result is final and cannot be changed',
			});
		}

		const finalRoundNumber = await getFinalRoundNumberForApplicant(existingRound.applicant);
		const requestedStatus = String(req.body.status || '').toLowerCase();

		if (requestedStatus === 'offered' && existingRound.roundNumber < finalRoundNumber) {
			return res.status(400).json({
				message: `Offer can be marked only on the final round (Round ${finalRoundNumber}).`,
			});
		}

		if (requestedStatus === 'passed' && existingRound.roundNumber >= finalRoundNumber) {
			return res.status(400).json({
				message: `Round ${finalRoundNumber} is the final round for this role. Please choose Hold, Offered, or Rejected.`,
			});
		}

		const round = await InterviewRound.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true,
		});

		await syncRoundParticipantStatuses(round);

		res.status(200).json(round);
	} catch (error) {
		return handleControllerError(res, 'Error updating interview round', error);
	}
};

//delete an interview round by ID
exports.deleteInterviewRound = async (req, res) => {
	try {
		const round = await InterviewRound.findByIdAndDelete(req.params.id);

		if (!round) {
			return res.status(404).json({
				message: 'Interview round not found',
			});
		}

		if (round.interviewer) {
			const stillScheduled = await InterviewRound.exists({
				interviewer: round.interviewer,
				status: 'Scheduled',
			});
			if (!stillScheduled) {
				await Interviewer.findByIdAndUpdate(round.interviewer, { status: 'Available' });
			}
		}

		res.status(200).json({
			message: 'Interview round deleted',
		});
	} catch (error) {
		return handleControllerError(res, 'Error deleting interview round', error);
	}
};

