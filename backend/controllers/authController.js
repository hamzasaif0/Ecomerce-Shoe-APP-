const asyncHandler = require('express-async-handler');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { sendTokenCookies, clearTokenCookies, generateAccessToken } = require('../utils/generateTokens');
const sendEmail = require('../utils/sendEmail');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password, gender, dateOfBirth, marketingOptIn } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(400);
    throw new Error('An account with this email already exists');
  }

  // Password is hashed automatically by the User model's pre-save hook (bcrypt)
  const user = await User.create({
    firstName,
    lastName,
    email,
    password,
    gender,
    dateOfBirth,
    marketingOptIn,
  });

  sendTokenCookies(res, user._id, user.role);

  res.status(201).json({
    success: true,
    message: 'Account created successfully',
    user: user.toSafeObject(),
  });
});

// @desc    Login user & set JWT cookies
// @route   POST /api/auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Explicitly select password since schema excludes it by default
  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.comparePassword(password))) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  if (!user.isActive) {
    res.status(403);
    throw new Error('This account has been deactivated. Please contact support.');
  }

  sendTokenCookies(res, user._id, user.role);

  res.status(200).json({
    success: true,
    message: 'Logged in successfully',
    user: user.toSafeObject(),
  });
});

// @desc    Logout user & clear cookies
// @route   POST /api/auth/logout
// @access  Private
const logoutUser = asyncHandler(async (req, res) => {
  clearTokenCookies(res);
  res.status(200).json({ success: true, message: 'Logged out successfully' });
});

// @desc    Refresh the access token using the refresh token cookie
// @route   POST /api/auth/refresh-token
// @access  Public (requires valid refreshToken cookie)
const refreshToken = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken;

  if (!token) {
    res.status(401);
    throw new Error('No refresh token provided');
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  } catch (error) {
    res.status(401);
    throw new Error('Refresh token invalid or expired, please log in again');
  }

  const user = await User.findById(decoded.id);
  if (!user || !user.isActive) {
    res.status(401);
    throw new Error('User not found or inactive');
  }

  const accessToken = generateAccessToken(user._id, user.role);
  const isProd = process.env.COOKIE_SECURE === 'true';

  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: process.env.COOKIE_SAME_SITE || 'lax',
    maxAge: 15 * 60 * 1000,
    path: '/',
  });

  res.status(200).json({ success: true, message: 'Access token refreshed' });
});

// @desc    Get currently logged-in user
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, user: req.user.toSafeObject() });
});

// @desc    Forgot password - generate reset token & email it to the user
// @route   POST /api/auth/forgot-password
// @access  Public
const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  // Always respond the same way to avoid leaking which emails are registered
  const genericResponse = {
    success: true,
    message: 'If that email is registered, a password reset link has been sent',
  };

  if (!user) {
    return res.status(200).json(genericResponse);
  }

  const resetToken = user.getResetPasswordToken();
  await user.save({ validateBeforeSave: false });

  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

  try {
    await sendEmail({
      to: user.email,
      subject: 'Password Reset Request',
      html: `<p>Hello ${user.firstName},</p>
             <p>You requested a password reset. Click the link below to set a new password. This link expires in 30 minutes.</p>
             <p><a href="${resetUrl}">${resetUrl}</a></p>
             <p>If you did not request this, please ignore this email.</p>`,
    });
  } catch (error) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save({ validateBeforeSave: false });
    res.status(500);
    throw new Error('Email could not be sent, please try again later');
  }

  res.status(200).json(genericResponse);
});

// @desc    Reset password using the token emailed to the user
// @route   PUT /api/auth/reset-password/:token
// @access  Public
const resetPassword = asyncHandler(async (req, res) => {
  const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    res.status(400);
    throw new Error('Invalid or expired reset token');
  }

  // Assigning triggers bcrypt hashing via the pre-save hook
  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();

  sendTokenCookies(res, user._id, user.role);

  res.status(200).json({ success: true, message: 'Password reset successful' });
});

// @desc    Update password while logged in
// @route   PUT /api/auth/update-password
// @access  Private
const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select('+password');

  if (!(await user.comparePassword(currentPassword))) {
    res.status(401);
    throw new Error('Current password is incorrect');
  }

  user.password = newPassword;
  await user.save();

  sendTokenCookies(res, user._id, user.role);

  res.status(200).json({ success: true, message: 'Password updated successfully' });
});

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  refreshToken,
  getMe,
  forgotPassword,
  resetPassword,
  updatePassword,
};
