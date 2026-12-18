const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { username, password, role } = req.body;
    if (!username || !password) return res.status(400).json({ success: false, error: 'Username and password are required' });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hash, role: role === 'admin' ? 'admin' : 'staff' });
    res.status(201).json({ success: true, data: { id: user._id, username: user.username, role: user.role } });
  } catch (err) { res.status(400).json({ success: false, error: err.message }); }
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user || !(await bcrypt.compare(String(password || ''), user.password)))
    return res.status(401).json({ success: false, error: 'Invalid credentials' });
  const token = jwt.sign(
    { id: user._id, username: user.username, role: user.role },
    process.env.JWT_SECRET || 'lab12-dev-secret', { expiresIn: '1h' });
  res.json({ success: true, data: { token } });
});
module.exports = router;
