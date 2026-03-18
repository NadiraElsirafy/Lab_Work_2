const Enrollment = require('../models/enrollment');
const Course = require('../models/course');

class EnrollmentService {
  async enrollStudent(studentId, courseId) {
    const course = await Course.findById(courseId);
    if (!course) {
      throw new Error('Course not found');
    }

    // Check if already enrolled
    const existing = await Enrollment.findOne({ studentId, courseId });
    if (existing) {
      throw new Error('Already enrolled in this course');
    }

    const enrollment = new Enrollment({
      studentId,
      courseId,
      amountPaid: course.price
    });

    await enrollment.save();
    return enrollment;
  }

  async getStudentEnrollments(studentId) {
    return await Enrollment.find({ studentId }).populate('courseId');
  }
}

module.exports = new EnrollmentService();
