const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = {
  async register(req, res) {
    try {
      const { username, password, role = 'user' } = req.body;
      const user = await req.apiService.register(username, password, role);
      
      const token = jwt.sign(
        { id: user.id, username, role },
        process.env.SECRET,
        { expiresIn: process.env.EXP }
      );

      res.status(201).json({
        status: true,
        message: 'Registration successful',
        user: { id: user.id, username, role },
        token
      });
    } catch (error) {
      res.status(400).json({
        status: false,
        message: error.message
      });
    }
  },

  async login(req, res) {
    try {
      const { username, password } = req.body;
      const token = await req.apiService.login(username, password);
      
      res.json({
        status: true,
        message: "Login successful",
        token,
        user: { username }
      });
    } catch (error) {
      res.status(401).json({ 
        status: false,
        message: error.message 
      });
    }
  },

  getDashboard(req, res) {
    res.status(200).json({
      message: `Welcome, ${req.user.username}!`,
      user: { username: req.user.username }
    });
  },

  async getAdminDashboard(req, res) {
    try {
      const users = await req.apiService.getAll();
      res.status(200).json({
        users,
        message: `Welcome admin, ${req.user.username}!`,
        user: req.user
      });
    } catch (error) {
      res.status(500).json({
        status: false,
        message: error.message
      });
    }
  }
};
