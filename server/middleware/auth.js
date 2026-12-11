const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // Read from httpOnly cookie first, then Authorization header
  const token = req.cookies?.et_token || req.headers.authorization?.split(' ')[1];

  if (!token)
    return res.status(401).json({ message: 'No token provided' });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.clearCookie('et_token');
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};
