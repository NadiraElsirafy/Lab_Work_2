class EnrollmentViewModel {
  static toListResponse(enrollments) {
    return enrollments.map(e => ({
      id: e._id,
      courseId: e.courseId,
      enrollmentDate: e.enrollmentDate,
      amountPaid: e.amountPaid
    }));
  }
}

module.exports = EnrollmentViewModel;
