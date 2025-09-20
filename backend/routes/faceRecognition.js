const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const { pool } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Configure multer for image uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Register face for user
router.post('/register-face', authenticateToken, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Image file is required'
      });
    }

    const { userId } = req.user;

    // Process image with sharp
    const processedImage = await sharp(req.file.buffer)
      .resize(224, 224) // Standard face recognition size
      .jpeg({ quality: 90 })
      .toBuffer();

    // In a real implementation, you would use a face recognition library like face-api.js
    // to extract face encodings. For now, we'll store the processed image.
    const faceEncoding = processedImage.toString('base64');

    // Update user with face encoding
    await pool.execute(
      'UPDATE users SET face_encoding = ? WHERE id = ?',
      [faceEncoding, userId]
    );

    // Store face encoding in dedicated table
    await pool.execute(
      'INSERT INTO face_encodings (user_id, encoding, image_path, confidence) VALUES (?, ?, ?, ?)',
      [userId, faceEncoding, null, 1.0]
    );

    res.json({
      success: true,
      message: 'Face registered successfully'
    });

  } catch (error) {
    console.error('Face registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Verify face for login
router.post('/verify-face', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Image file is required'
      });
    }

    // Process the uploaded image
    const processedImage = await sharp(req.file.buffer)
      .resize(224, 224)
      .jpeg({ quality: 90 })
      .toBuffer();

    const faceEncoding = processedImage.toString('base64');

    // In a real implementation, you would compare this with stored face encodings
    // For now, we'll do a simple check against stored encodings
    const [encodings] = await pool.execute(
      'SELECT fe.*, u.email, u.role, e.first_name, e.last_name, e.employee_id, e.company_id, e.profile_picture FROM face_encodings fe JOIN users u ON fe.user_id = u.id LEFT JOIN employees e ON u.id = e.user_id WHERE u.is_active = 1'
    );

    // Simple comparison (in real implementation, use proper face recognition)
    let matchedUser = null;
    for (const encoding of encodings) {
      // This is a simplified comparison - in reality, you'd use proper face recognition algorithms
      if (encoding.encoding === faceEncoding) {
        matchedUser = encoding;
        break;
      }
    }

    if (!matchedUser) {
      return res.status(401).json({
        success: false,
        message: 'Face not recognized'
      });
    }

    // Generate JWT token
    const jwt = require('jsonwebtoken');
    const token = jwt.sign(
      { 
        userId: matchedUser.user_id, 
        email: matchedUser.email, 
        role: matchedUser.role, 
        companyId: matchedUser.company_id 
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Update last login
    await pool.execute(
      'UPDATE users SET last_login = NOW() WHERE id = ?',
      [matchedUser.user_id]
    );

    res.json({
      success: true,
      message: 'Face verification successful',
      data: {
        token,
        user: {
          id: matchedUser.user_id,
          email: matchedUser.email,
          role: matchedUser.role,
          firstName: matchedUser.first_name,
          lastName: matchedUser.last_name,
          employeeId: matchedUser.employee_id,
          profilePicture: matchedUser.profile_picture,
          companyId: matchedUser.company_id
        }
      }
    });

  } catch (error) {
    console.error('Face verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get face recognition status
router.get('/status', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.user;

    const [encodings] = await pool.execute(
      'SELECT COUNT(*) as count FROM face_encodings WHERE user_id = ?',
      [userId]
    );

    res.json({
      success: true,
      data: {
        hasFaceRegistered: encodings[0].count > 0
      }
    });

  } catch (error) {
    console.error('Face status error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Delete face registration
router.delete('/delete-face', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.user;

    // Delete face encodings
    await pool.execute(
      'DELETE FROM face_encodings WHERE user_id = ?',
      [userId]
    );

    // Clear face encoding from users table
    await pool.execute(
      'UPDATE users SET face_encoding = NULL WHERE id = ?',
      [userId]
    );

    res.json({
      success: true,
      message: 'Face registration deleted successfully'
    });

  } catch (error) {
    console.error('Face deletion error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
