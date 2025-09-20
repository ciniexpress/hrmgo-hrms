const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../config/database');
const { authenticateToken, checkPermission } = require('../middleware/auth');
const { calculateWorkingDays, getPaginationInfo } = require('../utils/helpers');

const router = express.Router();

// Get leave types
router.get('/types', authenticateToken, async (req, res) => {
  try {
    const { companyId, role } = req.user;

    const [leaveTypes] = await pool.execute(
      'SELECT * FROM leave_types WHERE (company_id = ? OR ? = "super_admin") AND is_active = 1 ORDER BY name',
      [companyId, role]
    );

    res.json({
      success: true,
      data: leaveTypes
    });

  } catch (error) {
    console.error('Get leave types error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get leave applications
router.get('/applications', authenticateToken, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      status = '', 
      employeeId,
      startDate,
      endDate 
    } = req.query;

    const { userId, companyId, role } = req.user;
    const pagination = getPaginationInfo(page, limit, 0);

    // Build query conditions
    let whereConditions = [];
    let queryParams = [];

    if (role === 'employee') {
      // Employees can only see their own applications
      const [employees] = await pool.execute(
        'SELECT id FROM employees WHERE user_id = ? AND company_id = ?',
        [userId, companyId]
      );
      
      if (employees.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Employee not found'
        });
      }
      
      whereConditions.push('la.employee_id = ?');
      queryParams.push(employees[0].id);
    } else if (employeeId) {
      // Admin can filter by specific employee
      whereConditions.push('la.employee_id = ?');
      queryParams.push(employeeId);
    }

    // Add company filter for non-super-admin
    if (role !== 'super_admin') {
      whereConditions.push('e.company_id = ?');
      queryParams.push(companyId);
    }

    if (status) {
      whereConditions.push('la.status = ?');
      queryParams.push(status);
    }

    if (startDate) {
      whereConditions.push('la.start_date >= ?');
      queryParams.push(startDate);
    }

    if (endDate) {
      whereConditions.push('la.end_date <= ?');
      queryParams.push(endDate);
    }

    const whereClause = whereConditions.length > 0 ? 'WHERE ' + whereConditions.join(' AND ') : '';

    // Get total count
    const [countResult] = await pool.execute(`
      SELECT COUNT(*) as total
      FROM leave_applications la
      JOIN employees e ON la.employee_id = e.id
      ${whereClause}
    `, queryParams);
    
    const total = countResult[0].total;
    const paginationInfo = getPaginationInfo(page, limit, total);

    // Get leave applications
    const [applications] = await pool.execute(`
      SELECT 
        la.*,
        e.first_name,
        e.last_name,
        e.employee_id,
        d.name as department_name,
        lt.name as leave_type_name,
        lt.color as leave_type_color,
        approver.first_name as approver_first_name,
        approver.last_name as approver_last_name
      FROM leave_applications la
      JOIN employees e ON la.employee_id = e.id
      LEFT JOIN departments d ON e.department_id = d.id
      LEFT JOIN leave_types lt ON la.leave_type_id = lt.id
      LEFT JOIN employees approver ON la.approved_by = approver.id
      ${whereClause}
      ORDER BY la.applied_date DESC
      LIMIT ? OFFSET ?
    `, [...queryParams, paginationInfo.limit, paginationInfo.offset]);

    res.json({
      success: true,
      data: {
        applications,
        pagination: paginationInfo
      }
    });

  } catch (error) {
    console.error('Get leave applications error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Apply for leave
router.post('/apply', authenticateToken, [
  body('leaveTypeId').isInt(),
  body('startDate').isISO8601().toDateString(),
  body('endDate').isISO8601().toDateString(),
  body('reason').notEmpty().trim()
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

    const { leaveTypeId, startDate, endDate, reason } = req.body;
    const { userId, companyId } = req.user;

    // Get employee ID
    const [employees] = await pool.execute(
      'SELECT id FROM employees WHERE user_id = ? AND company_id = ?',
      [userId, companyId]
    );

    if (employees.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    const employeeId = employees[0].id;

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (start >= end) {
      return res.status(400).json({
        success: false,
        message: 'End date must be after start date'
      });
    }

    if (start < new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Cannot apply for leave in the past'
      });
    }

    // Calculate working days
    const days = calculateWorkingDays(startDate, endDate);

    // Check leave balance
    const currentYear = new Date().getFullYear();
    const [balance] = await pool.execute(
      'SELECT remaining_days FROM leave_balances WHERE employee_id = ? AND leave_type_id = ? AND year = ?',
      [employeeId, leaveTypeId, currentYear]
    );

    if (balance.length === 0 || balance[0].remaining_days < days) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient leave balance'
      });
    }

    // Check for overlapping applications
    const [overlapping] = await pool.execute(`
      SELECT id FROM leave_applications 
      WHERE employee_id = ? AND status IN ('pending', 'approved') 
      AND ((start_date <= ? AND end_date >= ?) OR (start_date <= ? AND end_date >= ?))
    `, [employeeId, startDate, startDate, endDate, endDate]);

    if (overlapping.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'You have overlapping leave applications'
      });
    }

    // Create leave application
    const [result] = await pool.execute(`
      INSERT INTO leave_applications (employee_id, leave_type_id, start_date, end_date, days, reason, status)
      VALUES (?, ?, ?, ?, ?, ?, 'pending')
    `, [employeeId, leaveTypeId, startDate, endDate, days, reason]);

    res.status(201).json({
      success: true,
      message: 'Leave application submitted successfully',
      data: {
        id: result.insertId,
        days
      }
    });

  } catch (error) {
    console.error('Apply leave error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Approve/Reject leave application
router.put('/:id/status', authenticateToken, checkPermission('leave.approve'), [
  body('status').isIn(['approved', 'rejected']),
  body('rejectionReason').optional().isString()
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

    const { id } = req.params;
    const { status, rejectionReason } = req.body;
    const { userId } = req.user;

    // Get leave application
    const [applications] = await pool.execute(
      'SELECT * FROM leave_applications WHERE id = ? AND status = "pending"',
      [id]
    );

    if (applications.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Leave application not found or already processed'
      });
    }

    const application = applications[0];

    // Update application status
    await pool.execute(
      'UPDATE leave_applications SET status = ?, approved_by = ?, approved_date = NOW(), rejection_reason = ? WHERE id = ?',
      [status, userId, rejectionReason, id]
    );

    // If approved, update leave balance
    if (status === 'approved') {
      const currentYear = new Date().getFullYear();
      await pool.execute(
        'UPDATE leave_balances SET used_days = used_days + ?, remaining_days = remaining_days - ? WHERE employee_id = ? AND leave_type_id = ? AND year = ?',
        [application.days, application.days, application.employee_id, application.leave_type_id, currentYear]
      );
    }

    res.json({
      success: true,
      message: `Leave application ${status} successfully`
    });

  } catch (error) {
    console.error('Update leave status error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get leave balance
router.get('/balance', authenticateToken, async (req, res) => {
  try {
    const { userId, companyId } = req.user;

    // Get employee ID
    const [employees] = await pool.execute(
      'SELECT id FROM employees WHERE user_id = ? AND company_id = ?',
      [userId, companyId]
    );

    if (employees.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    const employeeId = employees[0].id;
    const currentYear = new Date().getFullYear();

    // Get leave balances
    const [balances] = await pool.execute(`
      SELECT 
        lb.*,
        lt.name as leave_type_name,
        lt.color as leave_type_color,
        lt.max_days_per_year
      FROM leave_balances lb
      JOIN leave_types lt ON lb.leave_type_id = lt.id
      WHERE lb.employee_id = ? AND lb.year = ?
      ORDER BY lt.name
    `, [employeeId, currentYear]);

    res.json({
      success: true,
      data: balances
    });

  } catch (error) {
    console.error('Get leave balance error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Cancel leave application
router.put('/:id/cancel', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, companyId } = req.user;

    // Get employee ID
    const [employees] = await pool.execute(
      'SELECT id FROM employees WHERE user_id = ? AND company_id = ?',
      [userId, companyId]
    );

    if (employees.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    const employeeId = employees[0].id;

    // Get leave application
    const [applications] = await pool.execute(
      'SELECT * FROM leave_applications WHERE id = ? AND employee_id = ? AND status = "pending"',
      [id, employeeId]
    );

    if (applications.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Leave application not found or cannot be cancelled'
      });
    }

    // Cancel application
    await pool.execute(
      'UPDATE leave_applications SET status = "cancelled" WHERE id = ?',
      [id]
    );

    res.json({
      success: true,
      message: 'Leave application cancelled successfully'
    });

  } catch (error) {
    console.error('Cancel leave error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get leave statistics
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const { startDate, endDate, employeeId } = req.query;
    const { userId, companyId, role } = req.user;

    // Build query conditions
    let whereConditions = [];
    let queryParams = [];

    if (role === 'employee') {
      const [employees] = await pool.execute(
        'SELECT id FROM employees WHERE user_id = ? AND company_id = ?',
        [userId, companyId]
      );
      
      if (employees.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Employee not found'
        });
      }
      
      whereConditions.push('la.employee_id = ?');
      queryParams.push(employees[0].id);
    } else if (employeeId) {
      whereConditions.push('la.employee_id = ?');
      queryParams.push(employeeId);
    }

    if (role !== 'super_admin') {
      whereConditions.push('e.company_id = ?');
      queryParams.push(companyId);
    }

    if (startDate) {
      whereConditions.push('la.start_date >= ?');
      queryParams.push(startDate);
    }

    if (endDate) {
      whereConditions.push('la.end_date <= ?');
      queryParams.push(endDate);
    }

    const whereClause = whereConditions.length > 0 ? 'WHERE ' + whereConditions.join(' AND ') : '';

    // Get statistics
    const [stats] = await pool.execute(`
      SELECT 
        COUNT(*) as total_applications,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending_applications,
        SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) as approved_applications,
        SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) as rejected_applications,
        SUM(CASE WHEN status = 'approved' THEN days ELSE 0 END) as total_approved_days
      FROM leave_applications la
      JOIN employees e ON la.employee_id = e.id
      ${whereClause}
    `, queryParams);

    res.json({
      success: true,
      data: stats[0]
    });

  } catch (error) {
    console.error('Get leave stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
