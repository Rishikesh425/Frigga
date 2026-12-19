const express = require('express');
const router = express.Router();

const {
    createInterviewRound,
    getInterviewRounds,
    updateInterviewRound,
    deleteInterviewRound
} = require('../controllers/interviewRoundController');

router.post('/', createInterviewRound);
router.get('/', getInterviewRounds);
router.put('/:id', updateInterviewRound);
router.delete('/:id', deleteInterviewRound);

module.exports = router;