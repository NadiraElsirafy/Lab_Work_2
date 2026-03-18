class CourseViewModel {
  static toListResponse(courses) {
    return courses.map(course => this.toDetailResponse(course));
  }

  static toDetailResponse(course) {
    return {
      id: course._id,
      title: course.title,
      description: course.description,
      price: course.price,
      instructorId: course.instructorId,
      createdAt: course.createdAt,
      updatedAt: course.updatedAt
    };
  }
}

module.exports = CourseViewModel;
