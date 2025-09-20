const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../config/database');
const { authenticateToken, checkPermission, requireAdmin } = require('../middleware/auth');
const { generatePayslipNumber, getPaginationInfo } = require('../utils/helpers');

const router = express.Router();

// Get payroll periods
router.get('/periods', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { companyId, role } = req.user;
    const { page = 1, limit = 10, status = '' } = req.query;

    const pagination = getPaginationInfo(page, limit, 0);

    // Build query conditions
    let whereConditions = [];
    let queryParams = [];

    if (role !== 'super_admin') {
      whereConditions.push('company_id = ?');
      queryParams.push(companyId);
    }

    if (status) {
      whereConditions.push('status = ?');
      queryParams.push(status);
    }

    const whereClause = whereConditions.length > 0 ? 'WHERE ' + whereConditions.join(' AND ') : '';

    // Get total count
    const [countResult] = await pool.execute(`
      SELECT COUNT(*) as total FROM payroll_periods ${whereClause}
    `, queryParams);
    
    const total = countResult[0].total;
    const paginationInfo = getPaginationInfo(page, limit, total);

    // Get payroll periods
    const [periods] = await pool.execute(`
      SELECT 
        pp.*,
        e.first_name as created_by_first_name,
        e.last_name as created_by_last_name
      FROM payroll_periods pp
      LEFT JOIN employees e ON pp.created_by = e.id
      ${whereClause}
      ORDER BY pp.start_date DESC
      LIMIT ? OFFSET ?
    `, [...queryParams, paginationInfo.limit, paginationInfo.offset]);

    res.json({
      success: true,
      data: {
        periods,
        pagination: paginationInfo
      }
    });

  } catch (error) {
    console.error('Get payroll periods error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Create payroll period
router.post('/periods', authenticateToken, requireAdmin, [
  body('name').notEmpty().trim(),
  body('startDate').isISO8601().toDateString(),
  body('endDate').isISO8601().toDateString(),
  body('payDate').isISO8601().toDateString()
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

    const { name, startDate, endDate, payDate } = req.body;
    const { userId, companyId } = req.user;

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);
    const pay = new Date(payDate);

    if (start >= end) {
      return res.status(400).json({
        success: false,
        message: 'End date must be after start date'
      });
    }

    if (pay < end) {
      return res.status(400).json({
        success: false,
        message: 'Pay date must be after end date'
      });
    }

    // Create payroll period
    const [result] = await pool.execute(`
      INSERT INTO payroll_periods (company_id, name, start_date, end_date, pay_date, status, created_by)
      VALUES (?, ?, ?, ?, ?, 'draft', ?)
    `, [companyId, name, startDate, endDate, payDate, userId]);

    res.status(201).json({
      success: true,
      message: 'Payroll period created successfully',
      data: {
        id: result.insertId
      }
    });

  } catch (error) {
    console.error('Create payroll period error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get payroll records for a period
router.get('/periods/:periodId/records', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { periodId } = req.params;
    const { companyId, role } = req.user;
    const { page = 1, limit = 10, status = '' } = req.query;

    const pagination = getPaginationInfo(page, limit, 0);

    // Build query conditions
    let whereConditions = ['pr.payroll_period_id = ?'];
    let queryParams = [periodId];

    if (role !== 'super_admin') {
      whereConditions.push('e.company_id = ?');
      queryParams.push(companyId);
    }

    if (status) {
      whereConditions.push('pr.status = ?');
      queryParams.push(status);
    }

    const whereClause = 'WHERE ' + whereConditions.join(' AND ');

    // Get total count
    const [countResult] = await pool.execute(`
      SELECT COUNT(*) as total
      FROM payroll_records pr
      JOIN employees e ON pr.employee_id = e.id
      ${whereClause}
    `, queryParams);
    
    const total = countResult[0].total;
    const paginationInfo = getPaginationInfo(page, limit, total);

    // Get payroll records
    const [records] = await pool.execute(`
      SELECT 
        pr.*,
        e.first_name,
        e.last_name,
        e.employee_id,
        d.name as department_name
      FROM payroll_records pr
      JOIN employees e ON pr.employee_id = e.id
      LEFT JOIN departments d ON e.department_id = d.id
      ${whereClause}
      ORDER BY e.first_name, e.last_name
      LIMIT ? OFFSET ?
    `, [...queryParams, paginationInfo.limit, paginationInfo.offset]);

    res.json({
      success: true,
      data: {
        records,
        pagination: paginationInfo
      }
    });

  } catch (error) {
    console.error('Get payroll records error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Generate payroll for a period
router.post('/periods/:periodId/generate', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { periodId } = req.params;
    const { companyId, role } = req.user;

    // Get payroll period
    const [periods] = await pool.execute(
      'SELECT * FROM payroll_periods WHERE id = ? AND (company_id = ? OR ? = "super_admin")',
      [periodId, companyId, role]
    );

    if (periods.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Payroll period not found'
      });
    }

    const period = periods[0];

    if (period.status !== 'draft') {
      return res.status(400).json({
        success: false,
        message: 'Payroll period is not in draft status'
      });
    }

    // Get active employees for the company
    const [employees] = await pool.execute(`
      SELECT e.*, es.basic_salary, es.effective_date
      FROM employees e
      LEFT JOIN employee_salaries es ON e.id = es.employee_id AND es.is_active = 1
      WHERE e.company_id = ? AND e.is_active = 1 AND e.employment_status = 'active'
    `, [companyId]);

    // Generate payroll records
    for (const employee of employees) {
      const basicSalary = employee.basic_salary || 0;
      const allowances = 0; // Calculate based on salary structure
      const overtimePay = 0; // Calculate based on attendance
      const bonuses = 0; // Calculate based on performance
      const grossSalary = basicSalary + allowances + overtimePay + bonuses;
      
      // Calculate tax (simplified)
      const taxDeduction = grossSalary * 0.1; // 10% tax
      const otherDeductions = 0; // Calculate based on benefits
      const totalDeductions = taxDeduction + otherDeductions;
      const netSalary = grossSalary - totalDeductions;

      // Insert payroll record
      await pool.execute(`
        INSERT INTO payroll_records (
          payroll_period_id, employee_id, basic_salary, allowances, overtime_pay, bonuses,
          gross_salary, tax_deduction, other_deductions, total_deductions, net_salary, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft')
      `, [
        periodId, employee.id, basicSalary, allowances, overtimePay, bonuses,
        grossSalary, taxDeduction, otherDeductions, totalDeductions, netSalary
      ]);
    }

    // Update period status
    await pool.execute(
      'UPDATE payroll_periods SET status = "processing" WHERE id = ?',
      [periodId]
    );

    res.json({
      success: true,
      message: 'Payroll generated successfully',
      data: {
        employeeCount: employees.length
      }
    });

  } catch (error) {
    console.error('Generate payroll error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Approve payroll period
router.put('/periods/:periodId/approve', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { periodId } = req.params;
    const { companyId, role } = req.user;

    // Get payroll period
    const [periods] = await pool.execute(
      'SELECT * FROM payroll_periods WHERE id = ? AND (company_id = ? OR ? = "super_admin")',
      [periodId, companyId, role]
    );

    if (periods.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Payroll period not found'
      });
    }

    if (periods[0].status !== 'processing') {
      return res.status(400).json({
        success: false,
        message: 'Payroll period is not in processing status'
      });
    }

    // Update all payroll records to approved
    await pool.execute(
      'UPDATE payroll_records SET status = "approved" WHERE payroll_period_id = ?',
      [periodId]
    );

    // Update period status
    await pool.execute(
      'UPDATE payroll_periods SET status = "completed" WHERE id = ?',
      [periodId]
    );

    res.json({
      success: true,
      message: 'Payroll period approved successfully'
    });

  } catch (error) {
    console.error('Approve payroll error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get employee payslips
router.get('/payslips', authenticateToken, async (req, res) => {
  try {
    const { userId, companyId } = req.user;
    const { page = 1, limit = 10 } = req.query;

    const pagination = getPaginationInfo(page, limit, 0);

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

    // Get total count
    const [countResult] = await pool.execute(
      'SELECT COUNT(*) as total FROM payslips WHERE employee_id = ?',
      [employeeId]
    );
    
    const total = countResult[0].total;
    const paginationInfo = getPaginationInfo(page, limit, total);

    // Get payslips
    const [payslips] = await pool.execute(`
      SELECT 
        p.*,
        pr.net_salary,
        pr.gross_salary,
        pr.basic_salary,
        pr.allowances,
        pr.overtime_pay,
        pr.bonuses,
        pr.tax_deduction,
        pr.other_deductions,
        pp.name as period_name,
        pp.start_date,
        pp.end_date,
        pp.pay_date
      FROM payslips p
      JOIN payroll_records pr ON p.payroll_record_id = pr.id
      JOIN payroll_periods pp ON pr.payroll_period_id = pp.id
      WHERE p.employee_id = ?
      ORDER BY pp.pay_date DESC
      LIMIT ? OFFSET ?
    `, [employeeId, paginationInfo.limit, paginationInfo.offset]);

    res.json({
      success: true,
      data: {
        payslips,
        pagination: paginationInfo
      }
    });

  } catch (error) {
    console.error('Get payslips error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get payslip details
router.get('/payslips/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, companyId } = req.user;

    // Get payslip with employee verification
    const [payslips] = await pool.execute(`
      SELECT 
        p.*,
        pr.*,
        pp.name as period_name,
        pp.start_date,
        pp.end_date,
        pp.pay_date,
        e.first_name,
        e.last_name,
        e.employee_id
      FROM payslips p
      JOIN payroll_records pr ON p.payroll_record_id = pr.id
      JOIN payroll_periods pp ON pr.payroll_period_id = pp.id
      JOIN employees e ON pr.employee_id = e.id
      WHERE p.id = ? AND e.user_id = ? AND e.company_id = ?
    `, [id, userId, companyId]);

    if (payslips.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Payslip not found'
      });
    }

    res.json({
      success: true,
      data: payslips[0]
    });

  } catch (error) {
    console.error('Get payslip details error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get payroll statistics
router.get('/stats', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const { companyId, role } = req.user;

    // Build query conditions
    let whereConditions = [];
    let queryParams = [];

    if (role !== 'super_admin') {
      whereConditions.push('e.company_id = ?');
      queryParams.push(companyId);
    }

    if (startDate) {
      whereConditions.push('pp.start_date >= ?');
      queryParams.push(startDate);
    }

    if (endDate) {
      whereConditions.push('pp.end_date <= ?');
      queryParams.push(endDate);
    }

    const whereClause = whereConditions.length > 0 ? 'WHERE ' + whereConditions.join(' AND ') : '';

    // Get statistics
    const [stats] = await pool.execute(`
      SELECT 
        COUNT(DISTINCT pp.id) as total_periods,
        COUNT(pr.id) as total_records,
        SUM(pr.gross_salary) as total_gross_salary,
        SUM(pr.tax_deduction) as total_tax_deduction,
        SUM(pr.other_deductions) as total_other_deductions,
        SUM(pr.net_salary) as total_net_salary,
        AVG(pr.net_salary) as average_net_salary
      FROM payroll_records pr
      JOIN payroll_periods pp ON pr.payroll_period_id = pp.id
      JOIN employees e ON pr.employee_id = e.id
      ${whereClause}
    `, queryParams);

    res.json({
      success: true,
      data: stats[0]
    });

  } catch (error) {
    console.error('Get payroll stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
