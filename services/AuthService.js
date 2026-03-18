const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class AuthService {
  async register(data) {
    const { name, email, password, role } = data;
    
    // Check if user exists
    let user = await User.findOne({ email });
    if (user) {
      throw new Error('User already exists');
    }

    user = new User({ name, email, password, role });
    await user.save();

    return this.generateToken(user);
  }

  async login(email, password) {
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }

    return this.generateToken(user);
  }

  generateToken(user) {
    const payload = {
      user: {
        id: user.id,
        role: user.role
      }
    };
    const secret = process.env.JWT_SECRET || 'secret123';
    const token = jwt.sign(payload, secret, { expiresIn: '10h' });
    return { user, token };
  }
}

module.exports = new AuthService();
