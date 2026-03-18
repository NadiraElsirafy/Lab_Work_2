const express = require('express');
const router = express.Router();
const courseController = require('../controllers/CourseController');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');

// Public or student route to get courses
router.get('/', auth, courseController.getCourses);
router.get('/:id', auth, courseController.getCourse);

// Admin only routes for course management
router.post('/', auth, role(['admin']), courseController.createCourse);
router.put('/:id', auth, role(['admin']), courseController.updateCourse);
router.delete('/:id', auth, role(['admin']), courseController.deleteCourse);

module.exports = router;
