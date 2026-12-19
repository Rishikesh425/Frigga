const express = require('express');
const router = express.Router();
const {
    createInterviewer,
    getInterviewers,
    getInterviewerById,
    updateInterviewer,
    deleteInterviewer
} = require('../controllers/interviewerController');

router.post('/', createInterviewer);
router.get('/', getInterviewers);
router.get('/:id', getInterviewerById);
router.put('/:id', updateInterviewer);
router.delete('/:id', deleteInterviewer);

module.exports = router;