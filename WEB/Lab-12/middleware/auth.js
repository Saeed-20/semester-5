const jwt = require('jsonwebtoken');
const SECRET = () => process.env.JWT_SECRET || 'lab12-dev-secret';

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ success: false, error: 'No token provided' });
  try { req.user = jwt.verify(token, SECRET()); next(); }
  catch { res.status(401).json({ success: false, error: 'Invalid or expired token' }); }
}
// Lab Task 2: only admins may delete
function requireAdmin(req, res, next) {
  requireAuth(req, res, () => {
    if (req.user.role !== 'admin') return res.status(403).json({ success: false, error: 'Forbidden' });
    next();
  });
}
module.exports = { requireAuth, requireAdmin };
