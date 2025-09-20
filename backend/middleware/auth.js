const jwt = require('jsonwebtoken');
const { pool } = require('../config/database');

// Authenticate JWT token
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access token required'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check if session exists and is valid
    const [sessions] = await pool.execute(
      'SELECT * FROM user_sessions WHERE user_id = ? AND token = ? AND expires_at > NOW()',
      [decoded.userId, token]
    );

    if (sessions.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }

    // Add user info to request
    req.user = decoded;
    req.token = token;
    next();

  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired'
      });
    }

    console.error('Auth middleware error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Check user permissions
const checkPermission = (permission) => {
  return async (req, res, next) => {
    try {
      const { role, userId } = req.user;

      // Super admin has all permissions
      if (role === 'super_admin') {
        return next();
      }

      // Check if user has the required permission
      const [permissions] = await pool.execute(`
        SELECT p.name 
        FROM permissions p
        JOIN role_permissions rp ON p.id = rp.permission_id
        WHERE rp.role = ? AND p.name = ?
      `, [role, permission]);

      if (permissions.length === 0) {
        return res.status(403).json({
          success: false,
          message: 'Insufficient permissions'
        });
      }

      next();

    } catch (error) {
      console.error('Permission check error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  };
};

// Check if user is company admin or super admin
const requireAdmin = (req, res, next) => {
  const { role } = req.user;
  
  if (role !== 'super_admin' && role !== 'company_admin') {
    return res.status(403).json({
      success: false,
      message: 'Admin access required'
    });
  }
  
  next();
};

// Check if user can access company data
const checkCompanyAccess = (req, res, next) => {
  const { role, companyId } = req.user;
  const requestedCompanyId = req.params.companyId || req.body.companyId;

  // Super admin can access all companies
  if (role === 'super_admin') {
    return next();
  }

  // Company admin and employees can only access their own company
  if (companyId && requestedCompanyId && companyId.toString() !== requestedCompanyId.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Access denied to this company data'
    });
  }

  next();
};

module.exports = {
  authenticateToken,
  checkPermission,
  requireAdmin,
  checkCompanyAccess
};
