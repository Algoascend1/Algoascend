const express = require('express');
const passport = require('passport');
const { signToken } = require('../config/jwt');
const rateLimit = require('express-rate-limit');
const { verifyToken } = require('../middleware/authMiddleware');
const {
  signup,
  login,
  forgotPassword,
  resetPassword,
  getMe,
} = require('../controllers/authController');

const router = express.Router();
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false });

// New auth endpoints
router.post('/api/auth/signup', authLimiter, signup);
router.post('/api/auth/login', authLimiter, login);
router.post('/api/auth/forgot-password', authLimiter, forgotPassword);
router.post('/api/auth/reset-password', authLimiter, resetPassword);
router.get('/api/auth/me', verifyToken, getMe);

// Google OAuth routes
router.get('/api/auth/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    prompt: 'select_account'
  })
);

router.get('/api/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    // Generate JWT token for the authenticated user
    const token = signToken(
      { id: req.user._id, email: req.user.email, role: req.user.role },
    );

    // Redirect to frontend with token
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    res.redirect(`${frontendUrl}/auth/callback#token=${encodeURIComponent(token)}`);
  }
);

// Apple OAuth routes
router.get('/api/auth/apple',
  passport.authenticate('apple', { scope: ['name', 'email'] })
);

router.post('/api/auth/apple/callback',
  passport.authenticate('apple', { failureRedirect: '/login' }),
  (req, res) => {
    // Generate JWT token for the authenticated user
    const token = signToken(
      { id: req.user._id, email: req.user.email, role: req.user.role },
    );

    // Redirect to frontend with token
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    res.redirect(`${frontendUrl}/auth/callback#token=${encodeURIComponent(token)}`);
  }
);

module.exports = router;

