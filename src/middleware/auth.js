const config = require('../config/config');

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing bearer token' });
  }

  const token = authHeader.slice('Bearer '.length);
  if (token !== 'demo-token') {
    return res.status(401).json({ error: 'Invalid token' });
  }

  req.user = {
    id: 1,
    username: 'alice',
    role: 'admin',
  };

  req.authenticatedAt = new Date().toISOString();
  next();
}

module.exports = {
  authenticateToken,
};
