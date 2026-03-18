const Course = require('../models/course');

class CourseService {
  async createCourse(data) {
    const course = new Course(data);
    await course.save();
    return course;
  }

  async getCourses() {
    return await Course.find();
  }

  async getCourseById(id) {
    return await Course.findById(id);
  }

  async updateCourse(id, data) {
    const course = await Course.findByIdAndUpdate(id, data, { new: true });
    if (!course) throw new Error('Course not found');
    return course;
  }

  async deleteCourse(id) {
    const course = await Course.findByIdAndDelete(id);
    if (!course) throw new Error('Course not found');
    return course;
  }
}

module.exports = new CourseService();