const authService = require('../services/AuthService');
const AuthViewModel = require('../viewmodels/AuthViewModel');

class AuthController {
  async register(req, res) {
    try {
      const { user, token } = await authService.register(req.body);
      res.status(201).json(AuthViewModel.toRegisterResponse(user, token));
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const { user, token } = await authService.login(email, password);
      res.json(AuthViewModel.toLoginResponse(user, token));
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
}

module.exports = new AuthController();
