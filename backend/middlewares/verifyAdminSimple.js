export default function verifyAdminSimple(req, res, next) {
  const token = req.headers['x-admin-token'];
  if (token === 'admin-token') {
    return next();
  }
  return res.status(403).json({ message: 'Admin access required' });
} 