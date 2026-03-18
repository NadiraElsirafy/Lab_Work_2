class DashboardViewModel {
  static toStatsResponse(stats) {
    return {
      totalCourses: stats.totalCourses,
      totalStudents: stats.totalStudents,
      revenue: stats.revenue
    };
  }
}

module.exports = DashboardViewModel;
