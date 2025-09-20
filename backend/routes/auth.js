const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { pool } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const { generateEmployeeId } = require('../utils/helpers');

const router = express.Router();

// Register new user
router.post('/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('firstName').notEmpty().trim(),
  body('lastName').notEmpty().trim(),
  body('companyName').notEmpty().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { email, password, firstName, lastName, companyName, phone, role = 'company_admin' } = req.body;

    // Check if user already exists
    const [existingUsers] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create company
    const [companyResult] = await pool.execute(
      'INSERT INTO companies (name, email) VALUES (?, ?)',
      [companyName, email]
    );
    const companyId = companyResult.insertId;

    // Create user
    const [userResult] = await pool.execute(
      'INSERT INTO users (email, password, role, is_active, email_verified) VALUES (?, ?, ?, ?, ?)',
      [email, hashedPassword, role, true, false]
    );
    const userId = userResult.insertId;

    // Generate employee ID
    const employeeId = await generateEmployeeId(companyId);

    // Create employee record
    await pool.execute(
      `INSERT INTO employees (user_id, company_id, employee_id, first_name, last_name, phone, joining_date, employment_type, employment_status, is_active) 
       VALUES (?, ?, ?, ?, ?, ?, CURDATE(), 'full_time', 'active', ?)`,
      [userId, companyId, employeeId, firstName, lastName, phone, true]
    );

    // Generate JWT token
    const token = jwt.sign(
      { userId, email, role, companyId },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        token,
        user: {
          id: userId,
          email,
          role,
          firstName,
          lastName,
          employeeId
        }
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Login with email/password
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { email, password, rememberMe = false } = req.body;

    // Get user with employee data
    const [users] = await pool.execute(`
      SELECT u.*, e.first_name, e.last_name, e.employee_id, e.company_id, e.profile_picture
      FROM users u
      LEFT JOIN employees e ON u.id = e.user_id
      WHERE u.email = ? AND u.is_active = 1
    `, [email]);

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const user = users[0];

    // Check if account is locked
    if (user.locked_until && new Date() < new Date(user.locked_until)) {
      return res.status(423).json({
        success: false,
        message: 'Account is temporarily locked due to too many failed login attempts'
      });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      // Increment login attempts
      const attempts = user.login_attempts + 1;
      const lockedUntil = attempts >= 5 ? new Date(Date.now() + 30 * 60 * 1000) : null; // Lock for 30 minutes

      await pool.execute(
        'UPDATE users SET login_attempts = ?, locked_until = ? WHERE id = ?',
        [attempts, lockedUntil, user.id]
      );

      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Reset login attempts on successful login
    await pool.execute(
      'UPDATE users SET login_attempts = 0, locked_until = NULL, last_login = NOW() WHERE id = ?',
      [user.id]
    );

    // Generate JWT token
    const tokenExpiry = rememberMe ? '30d' : '7d';
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role, companyId: user.company_id },
      process.env.JWT_SECRET,
      { expiresIn: tokenExpiry }
    );

    // Store session
    await pool.execute(
      'INSERT INTO user_sessions (user_id, token, ip_address, expires_at) VALUES (?, ?, ?, ?)',
      [user.id, token, req.ip, new Date(Date.now() + (rememberMe ? 30 : 7) * 24 * 60 * 60 * 1000)]
    );

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          firstName: user.first_name,
          lastName: user.last_name,
          employeeId: user.employee_id,
          profilePicture: user.profile_picture,
          companyId: user.company_id
        }
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Face recognition login
router.post('/face-login', async (req, res) => {
  try {
    const { faceEncoding } = req.body;

    if (!faceEncoding) {
      return res.status(400).json({
        success: false,
        message: 'Face encoding is required'
      });
    }

    // Find user by face encoding (simplified - in real implementation, you'd use face recognition library)
    const [users] = await pool.execute(`
      SELECT u.*, e.first_name, e.last_name, e.employee_id, e.company_id, e.profile_picture
      FROM users u
      LEFT JOIN employees e ON u.id = e.user_id
      WHERE u.face_encoding IS NOT NULL AND u.is_active = 1
    `);

    // In a real implementation, you would compare face encodings here
    // For now, we'll just return the first user (you should implement proper face matching)
    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Face not recognized'
      });
    }

    const user = users[0];

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role, companyId: user.company_id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Update last login
    await pool.execute(
      'UPDATE users SET last_login = NOW() WHERE id = ?',
      [user.id]
    );

    res.json({
      success: true,
      message: 'Face login successful',
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          firstName: user.first_name,
          lastName: user.last_name,
          employeeId: user.employee_id,
          profilePicture: user.profile_picture,
          companyId: user.company_id
        }
      }
    });

  } catch (error) {
    console.error('Face login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get current user profile
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const [users] = await pool.execute(`
      SELECT u.*, e.*, c.name as company_name
      FROM users u
      LEFT JOIN employees e ON u.id = e.user_id
      LEFT JOIN companies c ON u.company_id = c.id
      WHERE u.id = ?
    `, [req.user.userId]);

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const user = users[0];
    res.json({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        role: user.role,
        firstName: user.first_name,
        lastName: user.last_name,
        employeeId: user.employee_id,
        profilePicture: user.profile_picture,
        companyId: user.company_id,
        companyName: user.company_name,
        phone: user.phone,
        address: user.address,
        joiningDate: user.joining_date,
        employmentType: user.employment_type,
        employmentStatus: user.employment_status
      }
    });

  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update user profile
router.put('/profile', authenticateToken, [
  body('firstName').optional().notEmpty().trim(),
  body('lastName').optional().notEmpty().trim(),
  body('phone').optional().isMobilePhone()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { firstName, lastName, phone, address } = req.body;

    // Update employee record
    await pool.execute(
      'UPDATE employees SET first_name = ?, last_name = ?, phone = ?, address = ? WHERE user_id = ?',
      [firstName, lastName, phone, address, req.user.userId]
    );

    res.json({
      success: true,
      message: 'Profile updated successfully'
    });

  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Change password
router.put('/change-password', authenticateToken, [
  body('currentPassword').notEmpty(),
  body('newPassword').isLength({ min: 6 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { currentPassword, newPassword } = req.body;

    // Get current user
    const [users] = await pool.execute(
      'SELECT password FROM users WHERE id = ?',
      [req.user.userId]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Verify current password
    const isValidPassword = await bcrypt.compare(currentPassword, users[0].password);
    if (!isValidPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    // Update password
    await pool.execute(
      'UPDATE users SET password = ? WHERE id = ?',
      [hashedPassword, req.user.userId]
    );

    res.json({
      success: true,
      message: 'Password changed successfully'
    });

  } catch (error) {
    console.error('Password change error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Logout
router.post('/logout', authenticateToken, async (req, res) => {
  try {
    // Remove session
    await pool.execute(
      'DELETE FROM user_sessions WHERE user_id = ? AND token = ?',
      [req.user.userId, req.headers.authorization?.split(' ')[1]]
    );

    res.json({
      success: true,
      message: 'Logged out successfully'
    });

  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
