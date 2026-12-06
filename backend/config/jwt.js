const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET || JWT_SECRET.length < 32 || JWT_SECRET === 'change_this_secret') {
  throw new Error('JWT_SECRET must be configured with a random secret of at least 32 characters');
}

function signToken(payload, options = {}) {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '24h',
    issuer: 'algoascend-api',
    audience: 'algoascend-web',
    algorithm: 'HS256',
    ...options,
  });
}

module.exports = { JWT_SECRET, signToken };
