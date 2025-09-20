const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../config/database');
const { authenticateToken, checkPermission, requireAdmin } = require('../middleware/auth');
const { generateEmployeeId, getPaginationInfo, sanitizeInput } = require('../utils/helpers');

const router = express.Router();

// Get all employees with pagination and filters
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      search = '', 
      department = '', 
      status = 'active',
      companyId 
    } = req.query;

    const { userId, role, companyId: userCompanyId } = req.user;
    
    // Determine which company's data to fetch
    const targetCompanyId = companyId || userCompanyId;
    
    if (role !== 'super_admin' && targetCompanyId !== userCompanyId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied to this company data'
      });
    }

    const pagination = getPaginationInfo(page, limit, 0);
    
    // Build search conditions
    let whereConditions = ['e.company_id = ?'];
    let queryParams = [targetCompanyId];
    
    if (search) {
      whereConditions.push(`(e.first_name LIKE ? OR e.last_name LIKE ? OR e.employee_id LIKE ? OR e.phone LIKE ?)`);
      const searchTerm = `%${search}%`;
      queryParams.push(searchTerm, searchTerm, searchTerm, searchTerm);
    }
    
    if (department) {
      whereConditions.push('e.department_id = ?');
      queryParams.push(department);
    }
    
    if (status) {
      whereConditions.push('e.employment_status = ?');
      queryParams.push(status);
    }

    const whereClause = whereConditions.join(' AND ');

    // Get total count
    const [countResult] = await pool.execute(`
      SELECT COUNT(*) as total
      FROM employees e
      WHERE ${whereClause}
    `, queryParams);
    
    const total = countResult[0].total;
    const paginationInfo = getPaginationInfo(page, limit, total);

    // Get employees with pagination
    const [employees] = await pool.execute(`
      SELECT 
        e.*,
        d.name as department_name,
        des.name as designation_name,
        b.name as branch_name,
        rm.first_name as manager_first_name,
        rm.last_name as manager_last_name
      FROM employees e
      LEFT JOIN departments d ON e.department_id = d.id
      LEFT JOIN designations des ON e.designation_id = des.id
      LEFT JOIN branches b ON e.branch_id = b.id
      LEFT JOIN employees rm ON e.reporting_manager_id = rm.id
      WHERE ${whereClause}
      ORDER BY e.created_at DESC
      LIMIT ? OFFSET ?
    `, [...queryParams, paginationInfo.limit, paginationInfo.offset]);

    res.json({
      success: true,
      data: {
        employees,
        pagination: paginationInfo
      }
    });

  } catch (error) {
    console.error('Get employees error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get single employee
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { companyId, role } = req.user;

    const [employees] = await pool.execute(`
      SELECT 
        e.*,
        d.name as department_name,
        des.name as designation_name,
        b.name as branch_name,
        rm.first_name as manager_first_name,
        rm.last_name as manager_last_name,
        c.name as company_name
      FROM employees e
      LEFT JOIN departments d ON e.department_id = d.id
      LEFT JOIN designations des ON e.designation_id = des.id
      LEFT JOIN branches b ON e.branch_id = b.id
      LEFT JOIN employees rm ON e.reporting_manager_id = rm.id
      LEFT JOIN companies c ON e.company_id = c.id
      WHERE e.id = ? AND (e.company_id = ? OR ? = 'super_admin')
    `, [id, companyId, role]);

    if (employees.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    res.json({
      success: true,
      data: employees[0]
    });

  } catch (error) {
    console.error('Get employee error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Create new employee
router.post('/', authenticateToken, requireAdmin, [
  body('firstName').notEmpty().trim(),
  body('lastName').notEmpty().trim(),
  body('email').isEmail().normalizeEmail(),
  body('phone').isMobilePhone(),
  body('departmentId').isInt(),
  body('designationId').isInt(),
  body('joiningDate').isISO8601().toDateString()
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

    const {
      firstName,
      lastName,
      middleName,
      email,
      phone,
      dateOfBirth,
      gender,
      address,
      departmentId,
      designationId,
      branchId,
      reportingManagerId,
      salary,
      employmentType = 'full_time',
      joiningDate
    } = req.body;

    const { companyId } = req.user;

    // Check if email already exists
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

    // Create user account
    const [userResult] = await pool.execute(
      'INSERT INTO users (email, password, role, is_active, email_verified) VALUES (?, ?, ?, ?, ?)',
      [email, '$2a$12$defaultpassword', 'employee', true, false] // Default password, should be changed on first login
    );
    const userId = userResult.insertId;

    // Generate employee ID
    const employeeId = await generateEmployeeId(companyId);

    // Create employee record
    const [employeeResult] = await pool.execute(`
      INSERT INTO employees (
        user_id, company_id, branch_id, department_id, designation_id, employee_id,
        first_name, last_name, middle_name, date_of_birth, gender, phone, address,
        joining_date, employment_type, employment_status, salary, reporting_manager_id, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      userId, companyId, branchId, departmentId, designationId, employeeId,
      sanitizeInput(firstName), sanitizeInput(lastName), sanitizeInput(middleName),
      dateOfBirth, gender, phone, address, joiningDate, employmentType, 'active',
      salary, reportingManagerId, true
    ]);

    res.status(201).json({
      success: true,
      message: 'Employee created successfully',
      data: {
        id: employeeResult.insertId,
        employeeId,
        userId
      }
    });

  } catch (error) {
    console.error('Create employee error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update employee
router.put('/:id', authenticateToken, requireAdmin, [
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

    const { id } = req.params;
    const { companyId, role } = req.user;

    // Check if employee exists and belongs to company
    const [employees] = await pool.execute(
      'SELECT * FROM employees WHERE id = ? AND (company_id = ? OR ? = "super_admin")',
      [id, companyId, role]
    );

    if (employees.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    const {
      firstName,
      lastName,
      middleName,
      phone,
      dateOfBirth,
      gender,
      address,
      departmentId,
      designationId,
      branchId,
      reportingManagerId,
      salary,
      employmentType,
      employmentStatus
    } = req.body;

    // Update employee
    await pool.execute(`
      UPDATE employees SET
        first_name = ?, last_name = ?, middle_name = ?, phone = ?, date_of_birth = ?,
        gender = ?, address = ?, department_id = ?, designation_id = ?, branch_id = ?,
        reporting_manager_id = ?, salary = ?, employment_type = ?, employment_status = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [
      sanitizeInput(firstName), sanitizeInput(lastName), sanitizeInput(middleName),
      phone, dateOfBirth, gender, address, departmentId, designationId, branchId,
      reportingManagerId, salary, employmentType, employmentStatus, id
    ]);

    res.json({
      success: true,
      message: 'Employee updated successfully'
    });

  } catch (error) {
    console.error('Update employee error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Delete employee (soft delete)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { companyId, role } = req.user;

    // Check if employee exists
    const [employees] = await pool.execute(
      'SELECT * FROM employees WHERE id = ? AND (company_id = ? OR ? = "super_admin")',
      [id, companyId, role]
    );

    if (employees.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    // Soft delete employee
    await pool.execute(
      'UPDATE employees SET is_active = FALSE, employment_status = "terminated", updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [id]
    );

    // Deactivate user account
    await pool.execute(
      'UPDATE users SET is_active = FALSE WHERE id = ?',
      [employees[0].user_id]
    );

    res.json({
      success: true,
      message: 'Employee deleted successfully'
    });

  } catch (error) {
    console.error('Delete employee error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get employee statistics
router.get('/stats/overview', authenticateToken, async (req, res) => {
  try {
    const { companyId, role } = req.user;

    const [stats] = await pool.execute(`
      SELECT 
        COUNT(*) as total_employees,
        SUM(CASE WHEN employment_status = 'active' THEN 1 ELSE 0 END) as active_employees,
        SUM(CASE WHEN employment_status = 'inactive' THEN 1 ELSE 0 END) as inactive_employees,
        SUM(CASE WHEN employment_type = 'full_time' THEN 1 ELSE 0 END) as full_time_employees,
        SUM(CASE WHEN employment_type = 'part_time' THEN 1 ELSE 0 END) as part_time_employees,
        AVG(salary) as average_salary
      FROM employees 
      WHERE company_id = ? OR ? = 'super_admin'
    `, [companyId, role]);

    res.json({
      success: true,
      data: stats[0]
    });

  } catch (error) {
    console.error('Get employee stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
