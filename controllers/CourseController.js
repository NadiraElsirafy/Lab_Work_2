const courseService = require('../services/CourseService');
const CourseViewModel = require('../viewmodels/CourseViewModel');

class CourseController {
  async createCourse(req, res) {
    try {
      // Set instructorId from the authenticated user
      const courseData = { ...req.body, instructorId: req.user.id };
      const course = await courseService.createCourse(courseData);
      res.status(201).json(CourseViewModel.toDetailResponse(course));
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async getCourses(req, res) {
    try {
      const courses = await courseService.getCourses();
      res.json(CourseViewModel.toListResponse(courses));
    } catch (err) {
      res.status(500).json({ error: 'Server error' });
    }
  }

  async getCourse(req, res) {
    try {
      const course = await courseService.getCourseById(req.params.id);
      if (!course) return res.status(404).json({ msg: 'Course not found' });
      res.json(CourseViewModel.toDetailResponse(course));
    } catch (err) {
      res.status(500).json({ error: 'Server error' });
    }
  }

  async updateCourse(req, res) {
    try {
      const course = await courseService.updateCourse(req.params.id, req.body);
      res.json(CourseViewModel.toDetailResponse(course));
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  }

  async deleteCourse(req, res) {
    try {
      const course = await courseService.deleteCourse(req.params.id);
      res.json({ msg: 'Course removed', course: CourseViewModel.toDetailResponse(course) });
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  }
}

module.exports = new CourseController();
