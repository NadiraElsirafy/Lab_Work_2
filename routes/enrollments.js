const express = require('express');
const router = express.Router();
const enrollmentController = require('../controllers/EnrollmentController');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');

// Students can enroll
router.post('/', auth, role(['student']), enrollmentController.enroll);

// Students can view their enrollments
router.get('/my', auth, role(['student']), enrollmentController.getMyEnrollments);

module.exports = router;
