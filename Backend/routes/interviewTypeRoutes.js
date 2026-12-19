const express = require('express');

const router = express.Router();

const {
	createInterviewType,
	getInterviewTypes,
	getInterviewTypeById,
	updateInterviewType,
	deleteInterviewType,
} = require('../controllers/interviewTypeController');

router.post('/', createInterviewType);
router.get('/', getInterviewTypes);
router.get('/:id', getInterviewTypeById);
router.put('/:id', updateInterviewType);
router.delete('/:id', deleteInterviewType);

module.exports = router;