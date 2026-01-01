const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

router.post('/login', (req, res) => {
  console.log('Login attempt:', req.body.username);
  const { username, password } = req.body;
  if (!username || !password) {
    console.log('Missing credentials');
    return res.status(400).json({ message: 'Missing credentials' });
  }

  db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
    if (err) {
      console.error('DB error:', err);
      return res.status(500).json({ message: 'DB error', error: err.message });
    }
    if (!user) {
      console.log('User not found:', username);
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    bcrypt.compare(password, user.password, (err, ok) => {
      if (err) {
        console.error('Bcrypt error:', err);
        return res.status(500).json({ message: 'Auth error', error: err.message });
      }
      if (!ok) {
        console.log('Password mismatch for user:', username);
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: '8h' });
      console.log('Login successful for user:', username);
      res.json({ token });
    });
  });
});

module.exports = router;
