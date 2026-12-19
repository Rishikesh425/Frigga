const Applicant = require('../models/applicant');
const InterviewRound = require('../models/interviewRound');
const Interviewer = require('../models/interviewer');
const Role = require('../models/role');
const handleControllerError = require('../utils/handleError');

const escapeRegExp = (value) => String(value || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const getRoleForApplicant = async (applicantRole) => {
    if (!applicantRole) return null;

    return Role.findOne({
        name: new RegExp(`^${escapeRegExp(applicantRole)}$`, 'i'),
    });
};

const getApplicantStatusFromLatestRound = (round, role) => {
    if (!round) {
        return role && role.hasOpening === false ? 'Hold' : 'New';
    }

    const finalRoundNumber = role?.totalRounds || 3;
    const normalizedStatus = String(round.status || '').toLowerCase();

    if (normalizedStatus === 'rejected') return 'Rejected';
    if (normalizedStatus === 'offered' || normalizedStatus === 'completed') {
        if (round.roundNumber >= finalRoundNumber) return 'Offered';
        return role && role.hasOpening === false ? 'Hold' : 'To Be Scheduled';
    }

    if (role && role.hasOpening === false) return 'Hold';

    if (normalizedStatus === 'passed') return 'To Be Scheduled';
    if (normalizedStatus === 'hold') return 'Hold';
    
   if (normalizedStatus === 'scheduled') {
        const scheduledTime = round.scheduledAt ? new Date(round.scheduledAt) : null;
        const nowMs = Date.now();

        if (scheduledTime && !isNaN(scheduledTime.getTime())) {
            const scheduledMs = scheduledTime.getTime();
            
            if (scheduledMs > nowMs) {
                return 'To Be Scheduled';
            }
        }
        return 'Inprogress';
    }

    return 'New';
};
// Create Applicant
exports.createApplicant = async (req, res) => {
    try {
        const applicant = await Applicant.create(req.body);

        res.status(201).json(applicant);

    } catch (error) {
        return handleControllerError(res, 'Error creating applicant', error);
    }
};

// Get All Applicants
exports.getApplicants = async (req, res) => {
    try {
        const applicants = await Applicant.find();
        res.status(200).json(applicants);
    } catch (error) {
        return handleControllerError(res, 'Error fetching applicants', error);
    }
};

// Get Applicant By ID
exports.getApplicantById = async (req, res) => {
    try {

        const applicant = await Applicant.findById(req.params.id);

        if (!applicant) {
            return res.status(404).json({
                message: 'Applicant not found'
            });
        }

        res.status(200).json(applicant);

    } catch (error) {
        return handleControllerError(res, 'Error fetching applicant', error);
    }
};

// Update Applicant
exports.updateApplicant = async (req, res) => {
    try {

        const applicant = await Applicant.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!applicant) {
            return res.status(404).json({
                message: 'Applicant not found'
            });
        }

        res.status(200).json(applicant);

    } catch (error) {
        return handleControllerError(res, 'Error updating applicant', error);
    }
};

// Delete Applicant
exports.deleteApplicant = async (req, res) => {
    try {

        const applicant = await Applicant.findByIdAndDelete(req.params.id);

        if (!applicant) {
            return res.status(404).json({
                message: 'Applicant not found'
            });
        }

        const applicantRounds = await InterviewRound.find({ applicant: req.params.id });
        const affectedInterviewerIds = [
            ...new Set(
                applicantRounds
                    .filter((round) => String(round.status || '').toLowerCase() === 'scheduled')
                    .map((round) => String(round.interviewer))
            ),
        ];

        await InterviewRound.deleteMany({ applicant: req.params.id });

        await Promise.all(
            affectedInterviewerIds.map(async (interviewerId) => {
                const stillScheduled = await InterviewRound.exists({
                    interviewer: interviewerId,
                    status: 'Scheduled',
                });
                if (!stillScheduled) {
                    await Interviewer.findByIdAndUpdate(interviewerId, { status: 'Available' });
                }
            })
        );

        res.status(200).json({
            message: 'Applicant deleted successfully'
        });

    } catch (error) {
        return handleControllerError(res, 'Error deleting applicant', error);
    }
};

// Get Applicant Progress
exports.getApplicantProgress = async(req,res)=>{
try{
const applicantId=req.params.id;
const rounds=await InterviewRound.find({applicant:applicantId}).sort({roundNumber:1}).populate('interviewer');
const applicant=await Applicant.findById(applicantId);
if(!applicant){
return res.status(404).json({message:"Applicant not found"});
}
let currentRound=0;
if(rounds.length>0){
currentRound=Math.max(...rounds.map(r=>r.roundNumber)
);
}

const latestRound = rounds.length > 0 ? rounds[rounds.length - 1] : null;
const applicantRole = await getRoleForApplicant(applicant.role);
const roleTotalRounds = applicantRole?.totalRounds || 3;
const syncedApplicantStatus = getApplicantStatusFromLatestRound(latestRound, applicantRole);

if (applicant.status !== syncedApplicantStatus) {
    applicant.status = syncedApplicantStatus;
    await applicant.save();
}

const latestCompletedRound = [...rounds].reverse().find((round) => {
    const normalizedStatus = String(round.status || '').toLowerCase();
    return ['passed', 'offered', 'completed'].includes(normalizedStatus);
});

const getProgressSummary = (round) => {
    if (!round) return 'Not in interview';

    const normalizedStatus = String(round.status || '').toLowerCase();
    const activityDate = new Date(round.updatedAt || round.createdAt).toLocaleString();

    if (normalizedStatus === 'passed') {
        return `Round ${round.roundNumber}/${roleTotalRounds} completed on ${activityDate}`;
    }

    if ((normalizedStatus === 'offered' || normalizedStatus === 'completed') && round.roundNumber >= roleTotalRounds) {
        return `Round ${round.roundNumber}/${roleTotalRounds} offered on ${activityDate}`;
    }

    if (normalizedStatus === 'offered' || normalizedStatus === 'completed') {
        return `Round ${round.roundNumber}/${roleTotalRounds} completed on ${activityDate}`;
    }

    if (normalizedStatus === 'hold') {
        return `Round ${round.roundNumber}/${roleTotalRounds} on hold`;
    }

    if (normalizedStatus === 'rejected') {
        return `Round ${round.roundNumber}/${roleTotalRounds} rejected`;
    }

    return `Round ${round.roundNumber}/${roleTotalRounds}${normalizedStatus === 'scheduled' ? ' scheduled' : ''}`;
};

const progressSummary = latestRound ? getProgressSummary(latestRound) : 'Not in interview';

res.status(200).json({
    applicant,
    currentRound,
    totalRounds: rounds.length,
    roleTotalRounds,
    rounds,
    latestRound,
    latestCompletedRound,
    progressSummary,
});
}catch(error){
    return handleControllerError(res, 'Error fetching applicant progress', error);
}
};
