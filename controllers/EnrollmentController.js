const enrollmentService = require('../services/EnrollmentService');
const EnrollmentViewModel = require('../viewmodels/EnrollmentViewModel');

class EnrollmentController {
  async enroll(req, res) {
    try {
      const studentId = req.user.id;
      const { courseId } = req.body;
      const enrollment = await enrollmentService.enrollStudent(studentId, courseId);
      res.status(201).json(enrollment);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async getMyEnrollments(req, res) {
    try {
      const enrollments = await enrollmentService.getStudentEnrollments(req.user.id);
      res.json(EnrollmentViewModel.toListResponse(enrollments));
    } catch (err) {
      res.status(500).json({ error: 'Server error' });
    }
  }
}

module.exports = new EnrollmentController();
