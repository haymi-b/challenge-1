const express = require('express');
const { users } = require('../db/store');

const router = express.Router();

function validateCredentials(username, password) {
  const normalizedUsername = typeof username === 'string' ? username.trim() : '';
  const normalizedPassword = typeof password === 'string' ? password.trim() : '';
  return Boolean(normalizedUsername && normalizedPassword);
}

router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  console.log('DEBUG login', { username });
  const user = users.find((item) => item.username === username && item.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  return res.json({
    token: 'demo-token',
    expiresIn: 1800,
    issuedAt: new Date().toISOString(),
    user: {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
    },
  });
});

module.exports = router;
