const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const User = require('../models/User');
const { signToken } = require('../config/jwt');
const { transporter, isEmailEnabled, SMTP_FROM } = require('../config/email');

// Helper function to generate JWT token
const generateJWTToken = (user) => {
  return signToken(
    { id: user._id, email: user.email, role: user.role },
  );
};

// Allowed roles
const allowedRoles = ['student', 'professional'];

// Signup
async function signup(req, res) {
  try {
    const { name, email, password, mobile, role, institution, batchYear, companyName } = req.body;

    // Validation
    if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string' || !name.trim() || !email.trim() || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }
    if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
      return res.status(400).json({ error: 'Password must be at least 8 characters and no more than 72 bytes' });
    }

    // FIX: secure role handling
    const finalRole = allowedRoles.includes(role) ? role : 'student';

    // FIX: safe duplicate check
    const normalizedEmail = email.trim().toLowerCase();
    const query = [{ email: normalizedEmail }];
    if (mobile) query.push({ mobile });

    const existingUser = await User.findOne({ $or: query });

    if (existingUser) {
      return res.status(400).json({ error: 'User with this email or mobile already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = new User({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      mobile,
      role: finalRole,
      institution: institution || '',
      batchYear: batchYear || '',
      companyName: companyName || '',
      isPhoneVerified: true
    });

    await newUser.save();

    // Generate token
    const token = generateJWTToken(newUser);

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        mobile: newUser.mobile,
        role: newUser.role
      }
    });

  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Error creating user' });
  }
}

// Login
async function login(req, res) {
  try {
    const { email, mobile, password } = req.body;

    if ((!email && !mobile) || typeof password !== 'string' || !password) {
      return res.status(400).json({ error: 'Email/mobile and password are required' });
    }

    if (email && typeof email !== 'string') {
      return res.status(400).json({ error: 'Email/mobile and password are required' });
    }
    const query = email ? { email: email.trim().toLowerCase() } : { mobile };
    const user = await User.findOne(query);

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateJWTToken(user);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Error during login' });
  }
}

// Forgot Password
async function forgotPassword(req, res) {
  try {
    const { email } = req.body;

    if (typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({ error: 'Email is required' });
    }

    if (!isEmailEnabled || !transporter || !process.env.FRONTEND_URL) {
      console.error('Password reset unavailable: SMTP or FRONTEND_URL is not configured');
      return res.status(503).json({ error: 'Password reset email is temporarily unavailable' });
    }
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    // Keep the response identical whether or not the account exists.
    if (!user) return res.json({ message: 'If an account exists for that email, a reset link will be sent.' });
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    const resetPasswordExpires = Date.now() + 3600000;

    user.resetPasswordToken = resetPasswordToken;
    user.resetPasswordExpires = resetPasswordExpires;

    await user.save();

    const frontendUrl = process.env.FRONTEND_URL;
    const resetUrl = `${frontendUrl.replace(/\/$/, '')}/reset-password#token=${encodeURIComponent(resetToken)}`;
    await transporter.sendMail({
      from: `"AlgoAscend" <${SMTP_FROM}>`,
      to: user.email,
      subject: 'Reset your AlgoAscend password',
      text: `Use this link to reset your password. It expires in one hour: ${resetUrl}`,
      html: `<p>We received a request to reset your password.</p><p><a href="${resetUrl}">Reset password</a></p><p>This link expires in one hour. If you did not request this, you can ignore this email.</p>`,
    });

    res.json({ message: 'If an account exists for that email, a reset link will be sent.' });

  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ error: 'Error processing request' });
  }
}

// Reset Password
async function resetPassword(req, res) {
  try {
    const { token, newPassword } = req.body;

    if (typeof token !== 'string' || typeof newPassword !== 'string' || !token || !newPassword) {
      return res.status(400).json({ error: 'Token and new password are required' });
    }
    if (newPassword.length < 8 || Buffer.byteLength(newPassword, 'utf8') > 72) {
      return res.status(400).json({ error: 'Password must be at least 8 characters and no more than 72 bytes' });
    }

    const resetPasswordToken = crypto.createHash('sha256').update(token).digest('hex');

    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ error: 'Invalid or expired token' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;

    await user.save();

    res.json({ message: 'Password reset successful' });

  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ error: 'Error resetting password' });
  }
}

// Get current user
async function getMe(req, res) {
  try {
    const user = await User.findById(req.user.id)
      .select('-password -resetPasswordToken -resetPasswordExpires');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });

  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Error fetching user' });
  }
}

module.exports = {
  signup,
  login,
  forgotPassword,
  resetPassword,
  getMe
};
