const express = require('express');
const router = express.Router();
const {
    createApplicant,
    getApplicants,
    getApplicantById,
    updateApplicant,
    deleteApplicant,
    getApplicantProgress
} = require('../controllers/applicantController');
router.post('/', createApplicant);
router.get('/', getApplicants);
router.get('/:id', getApplicantById);
router.put('/:id', updateApplicant);
router.delete('/:id', deleteApplicant);
router.get('/:id/progress',getApplicantProgress);

module.exports=router;
