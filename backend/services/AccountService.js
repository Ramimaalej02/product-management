const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const ApiService = require('./ApiService');
require('dotenv').config();

class AccountService extends ApiService {
  constructor(model) {
    super(model);
  }

  async register(username, password, role = 'user') {
    if (!username || !password) {
      throw new Error('Username and password are required');
    }

    const existingUser = await this.model.findOne({ where: { username } });
    if (existingUser) {
      throw new Error('Username already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    return this.model.create({ username, password: hashedPassword, role });
  }

  async login(username, password) {
    if (!username || !password) {
      throw new Error('Username and password are required');
    }

    const user = await this.model.findOne({ where: { username } });
    if (!user) {
      throw new Error('Invalid username or password');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid username or password');
    }

    return jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.SECRET,
      { expiresIn: process.env.EXP }
    );
  }
}

module.exports = AccountService;