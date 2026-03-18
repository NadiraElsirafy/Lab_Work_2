const Course = require('../models/course');
const Enrollment = require('../models/enrollment');
const User = require('../models/user');

class DashboardService {
  async getAdminStats() {
    const totalCourses = await Course.countDocuments();
    // Assuming 'student' role means student
    const totalStudents = await User.countDocuments({ role: 'student' });
    
    // Aggregation for Revenue
    const revenueData = await Enrollment.aggregate([
      { $group: { _id: null, totalRevenue: { $sum: '$amountPaid' } } }
    ]);

    return {
      totalCourses,
      totalStudents,
      revenue: revenueData[0]?.totalRevenue || 0
    };
  }
}

module.exports = new DashboardService();
