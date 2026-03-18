const dashboardService = require('../services/DashboardService');
const DashboardViewModel = require('../viewmodels/DashboardViewModel');

class DashboardController {
  async getDashboardStats(req, res) {
    try {
      const stats = await dashboardService.getAdminStats();
      res.json(DashboardViewModel.toStatsResponse(stats));
    } catch (err) {
      res.status(500).json({ error: 'Server error' });
    }
  }
}

module.exports = new DashboardController();
