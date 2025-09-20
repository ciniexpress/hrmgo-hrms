const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../config/database');
const { authenticateToken, checkPermission } = require('../middleware/auth');
const { calculateOvertimeHours, getPaginationInfo } = require('../utils/helpers');

const router = express.Router();

// Check in/out
router.post('/check-in', authenticateToken, [
  body('location').optional().isObject(),
  body('notes').optional().isString()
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

    const { userId, companyId } = req.user;
    const { location, notes } = req.body;
    const today = new Date().toISOString().split('T')[0];
    const currentTime = new Date().toTimeString().split(' ')[0];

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

    // Check if already checked in today
    const [existingAttendance] = await pool.execute(
      'SELECT * FROM attendance WHERE employee_id = ? AND date = ?',
      [employeeId, today]
    );

    if (existingAttendance.length > 0 && existingAttendance[0].check_in) {
      return res.status(400).json({
        success: false,
        message: 'Already checked in today'
      });
    }

    // Create or update attendance record
    if (existingAttendance.length > 0) {
      await pool.execute(
        'UPDATE attendance SET check_in = ?, location = ?, notes = ?, updated_at = CURRENT_TIMESTAMP WHERE employee_id = ? AND date = ?',
        [currentTime, JSON.stringify(location), notes, employeeId, today]
      );
    } else {
      await pool.execute(
        'INSERT INTO attendance (employee_id, date, check_in, location, notes, status) VALUES (?, ?, ?, ?, ?, ?)',
        [employeeId, today, currentTime, JSON.stringify(location), notes, 'present']
      );
    }

    res.json({
      success: true,
      message: 'Checked in successfully',
      data: {
        checkInTime: currentTime,
        date: today
      }
    });

  } catch (error) {
    console.error('Check-in error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

router.post('/check-out', authenticateToken, [
  body('location').optional().isObject(),
  body('notes').optional().isString()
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

    const { userId, companyId } = req.user;
    const { location, notes } = req.body;
    const today = new Date().toISOString().split('T')[0];
    const currentTime = new Date().toTimeString().split(' ')[0];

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

    // Check if checked in today
    const [existingAttendance] = await pool.execute(
      'SELECT * FROM attendance WHERE employee_id = ? AND date = ? AND check_in IS NOT NULL',
      [employeeId, today]
    );

    if (existingAttendance.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Must check in first'
      });
    }

    if (existingAttendance[0].check_out) {
      return res.status(400).json({
        success: false,
        message: 'Already checked out today'
      });
    }

    // Calculate total hours
    const checkInTime = existingAttendance[0].check_in;
    const checkInDate = new Date(`${today} ${checkInTime}`);
    const checkOutDate = new Date(`${today} ${currentTime}`);
    const totalHours = (checkOutDate - checkInDate) / (1000 * 60 * 60);
    const overtimeHours = calculateOvertimeHours(totalHours, 8);

    // Update attendance record
    await pool.execute(
      'UPDATE attendance SET check_out = ?, total_hours = ?, overtime_hours = ?, location = ?, notes = ?, updated_at = CURRENT_TIMESTAMP WHERE employee_id = ? AND date = ?',
      [currentTime, totalHours, overtimeHours, JSON.stringify(location), notes, employeeId, today]
    );

    res.json({
      success: true,
      message: 'Checked out successfully',
      data: {
        checkOutTime: currentTime,
        totalHours: totalHours.toFixed(2),
        overtimeHours: overtimeHours.toFixed(2),
        date: today
      }
    });

  } catch (error) {
    console.error('Check-out error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get attendance records
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      startDate, 
      endDate, 
      employeeId,
      status 
    } = req.query;

    const { userId, companyId, role } = req.user;
    const pagination = getPaginationInfo(page, limit, 0);

    // Build query conditions
    let whereConditions = [];
    let queryParams = [];

    if (role === 'employee') {
      // Employees can only see their own attendance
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
      
      whereConditions.push('a.employee_id = ?');
      queryParams.push(employees[0].id);
    } else if (employeeId) {
      // Admin can filter by specific employee
      whereConditions.push('a.employee_id = ?');
      queryParams.push(employeeId);
    }

    // Add company filter for non-super-admin
    if (role !== 'super_admin') {
      whereConditions.push('e.company_id = ?');
      queryParams.push(companyId);
    }

    if (startDate) {
      whereConditions.push('a.date >= ?');
      queryParams.push(startDate);
    }

    if (endDate) {
      whereConditions.push('a.date <= ?');
      queryParams.push(endDate);
    }

    if (status) {
      whereConditions.push('a.status = ?');
      queryParams.push(status);
    }

    const whereClause = whereConditions.length > 0 ? 'WHERE ' + whereConditions.join(' AND ') : '';

    // Get total count
    const [countResult] = await pool.execute(`
      SELECT COUNT(*) as total
      FROM attendance a
      JOIN employees e ON a.employee_id = e.id
      ${whereClause}
    `, queryParams);
    
    const total = countResult[0].total;
    const paginationInfo = getPaginationInfo(page, limit, total);

    // Get attendance records
    const [attendance] = await pool.execute(`
      SELECT 
        a.*,
        e.first_name,
        e.last_name,
        e.employee_id,
        d.name as department_name
      FROM attendance a
      JOIN employees e ON a.employee_id = e.id
      LEFT JOIN departments d ON e.department_id = d.id
      ${whereClause}
      ORDER BY a.date DESC, a.created_at DESC
      LIMIT ? OFFSET ?
    `, [...queryParams, paginationInfo.limit, paginationInfo.offset]);

    res.json({
      success: true,
      data: {
        attendance,
        pagination: paginationInfo
      }
    });

  } catch (error) {
    console.error('Get attendance error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get attendance statistics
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
      
      whereConditions.push('a.employee_id = ?');
      queryParams.push(employees[0].id);
    } else if (employeeId) {
      whereConditions.push('a.employee_id = ?');
      queryParams.push(employeeId);
    }

    if (role !== 'super_admin') {
      whereConditions.push('e.company_id = ?');
      queryParams.push(companyId);
    }

    if (startDate) {
      whereConditions.push('a.date >= ?');
      queryParams.push(startDate);
    }

    if (endDate) {
      whereConditions.push('a.date <= ?');
      queryParams.push(endDate);
    }

    const whereClause = whereConditions.length > 0 ? 'WHERE ' + whereConditions.join(' AND ') : '';

    // Get statistics
    const [stats] = await pool.execute(`
      SELECT 
        COUNT(*) as total_days,
        SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) as present_days,
        SUM(CASE WHEN status = 'absent' THEN 1 ELSE 0 END) as absent_days,
        SUM(CASE WHEN status = 'late' THEN 1 ELSE 0 END) as late_days,
        AVG(total_hours) as avg_hours_per_day,
        SUM(total_hours) as total_hours,
        SUM(overtime_hours) as total_overtime_hours
      FROM attendance a
      JOIN employees e ON a.employee_id = e.id
      ${whereClause}
    `, queryParams);

    res.json({
      success: true,
      data: stats[0]
    });

  } catch (error) {
    console.error('Get attendance stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update attendance record (admin only)
router.put('/:id', authenticateToken, checkPermission('attendance.update'), [
  body('checkIn').optional().isTime(),
  body('checkOut').optional().isTime(),
  body('status').optional().isIn(['present', 'absent', 'late', 'half_day', 'on_leave']),
  body('notes').optional().isString()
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
    const { checkIn, checkOut, status, notes } = req.body;

    // Check if attendance record exists
    const [attendance] = await pool.execute(
      'SELECT * FROM attendance WHERE id = ?',
      [id]
    );

    if (attendance.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Attendance record not found'
      });
    }

    let updateFields = [];
    let updateValues = [];

    if (checkIn) {
      updateFields.push('check_in = ?');
      updateValues.push(checkIn);
    }

    if (checkOut) {
      updateFields.push('check_out = ?');
      updateValues.push(checkOut);
    }

    if (status) {
      updateFields.push('status = ?');
      updateValues.push(status);
    }

    if (notes !== undefined) {
      updateFields.push('notes = ?');
      updateValues.push(notes);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update'
      });
    }

    updateFields.push('updated_at = CURRENT_TIMESTAMP');
    updateValues.push(id);

    await pool.execute(
      `UPDATE attendance SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );

    res.json({
      success: true,
      message: 'Attendance record updated successfully'
    });

  } catch (error) {
    console.error('Update attendance error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
