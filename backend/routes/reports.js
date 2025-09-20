const express = require('express');
const { pool } = require('../config/database');
const { authenticateToken, checkPermission } = require('../middleware/auth');

const router = express.Router();

// Income vs Expense Report
router.get('/income-expense', authenticateToken, checkPermission('reports.read'), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const { companyId, role } = req.user;

    // Build query conditions
    let whereConditions = [];
    let queryParams = [];

    if (role !== 'super_admin') {
      whereConditions.push('company_id = ?');
      queryParams.push(companyId);
    }

    if (startDate) {
      whereConditions.push('date >= ?');
      queryParams.push(startDate);
    }

    if (endDate) {
      whereConditions.push('date <= ?');
      queryParams.push(endDate);
    }

    const whereClause = whereConditions.length > 0 ? 'WHERE ' + whereConditions.join(' AND ') : '';

    // Get income data (from payroll records)
    const [incomeData] = await pool.execute(`
      SELECT 
        DATE_FORMAT(pp.pay_date, '%Y-%m') as month,
        SUM(pr.gross_salary) as income
      FROM payroll_records pr
      JOIN payroll_periods pp ON pr.payroll_period_id = pp.id
      JOIN employees e ON pr.employee_id = e.id
      ${whereClause}
      GROUP BY DATE_FORMAT(pp.pay_date, '%Y-%m')
      ORDER BY month
    `, queryParams);

    // Get expense data (from company expenses - you'd need to create this table)
    const [expenseData] = await pool.execute(`
      SELECT 
        DATE_FORMAT(pp.pay_date, '%Y-%m') as month,
        SUM(pr.gross_salary) as expense
      FROM payroll_records pr
      JOIN payroll_periods pp ON pr.payroll_period_id = pp.id
      JOIN employees e ON pr.employee_id = e.id
      ${whereClause}
      GROUP BY DATE_FORMAT(pp.pay_date, '%Y-%m')
      ORDER BY month
    `, queryParams);

    // Combine data
    const reportData = incomeData.map(income => {
      const expense = expenseData.find(exp => exp.month === income.month);
      return {
        month: income.month,
        income: parseFloat(income.income) || 0,
        expense: parseFloat(expense?.expense) || 0,
        profit: (parseFloat(income.income) || 0) - (parseFloat(expense?.expense) || 0)
      };
    });

    res.json({
      success: true,
      data: reportData
    });

  } catch (error) {
    console.error('Income expense report error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Attendance Report
router.get('/attendance', authenticateToken, checkPermission('reports.read'), async (req, res) => {
  try {
    const { startDate, endDate, departmentId } = req.query;
    const { companyId, role } = req.user;

    // Build query conditions
    let whereConditions = [];
    let queryParams = [];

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

    if (departmentId) {
      whereConditions.push('e.department_id = ?');
      queryParams.push(departmentId);
    }

    const whereClause = whereConditions.length > 0 ? 'WHERE ' + whereConditions.join(' AND ') : '';

    // Get monthly attendance data
    const [attendanceData] = await pool.execute(`
      SELECT 
        DATE_FORMAT(a.date, '%Y-%m') as month,
        COUNT(*) as total_days,
        SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) as present_days,
        SUM(CASE WHEN a.status = 'absent' THEN 1 ELSE 0 END) as absent_days,
        SUM(CASE WHEN a.status = 'late' THEN 1 ELSE 0 END) as late_days,
        AVG(a.total_hours) as avg_hours
      FROM attendance a
      JOIN employees e ON a.employee_id = e.id
      ${whereClause}
      GROUP BY DATE_FORMAT(a.date, '%Y-%m')
      ORDER BY month
    `, queryParams);

    // Get department-wise data
    const [departmentData] = await pool.execute(`
      SELECT 
        d.name as department,
        COUNT(DISTINCT a.employee_id) as employees,
        COUNT(*) as total_days,
        SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) as present_days,
        SUM(CASE WHEN a.status = 'absent' THEN 1 ELSE 0 END) as absent_days
      FROM attendance a
      JOIN employees e ON a.employee_id = e.id
      LEFT JOIN departments d ON e.department_id = d.id
      ${whereClause}
      GROUP BY d.id, d.name
      ORDER BY present_days DESC
    `, queryParams);

    res.json({
      success: true,
      data: {
        monthly: attendanceData,
        byDepartment: departmentData
      }
    });

  } catch (error) {
    console.error('Attendance report error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Leave Report
router.get('/leave', authenticateToken, checkPermission('reports.read'), async (req, res) => {
  try {
    const { startDate, endDate, departmentId } = req.query;
    const { companyId, role } = req.user;

    // Build query conditions
    let whereConditions = [];
    let queryParams = [];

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

    if (departmentId) {
      whereConditions.push('e.department_id = ?');
      queryParams.push(departmentId);
    }

    const whereClause = whereConditions.length > 0 ? 'WHERE ' + whereConditions.join(' AND ') : '';

    // Get monthly leave data
    const [leaveData] = await pool.execute(`
      SELECT 
        DATE_FORMAT(la.applied_date, '%Y-%m') as month,
        COUNT(*) as total_applications,
        SUM(CASE WHEN la.status = 'approved' THEN 1 ELSE 0 END) as approved_applications,
        SUM(CASE WHEN la.status = 'pending' THEN 1 ELSE 0 END) as pending_applications,
        SUM(CASE WHEN la.status = 'rejected' THEN 1 ELSE 0 END) as rejected_applications,
        SUM(CASE WHEN la.status = 'approved' THEN la.days ELSE 0 END) as approved_days
      FROM leave_applications la
      JOIN employees e ON la.employee_id = e.id
      ${whereClause}
      GROUP BY DATE_FORMAT(la.applied_date, '%Y-%m')
      ORDER BY month
    `, queryParams);

    // Get leave type distribution
    const [leaveTypeData] = await pool.execute(`
      SELECT 
        lt.name as leave_type,
        lt.color,
        COUNT(*) as applications,
        SUM(la.days) as total_days
      FROM leave_applications la
      JOIN leave_types lt ON la.leave_type_id = lt.id
      JOIN employees e ON la.employee_id = e.id
      ${whereClause}
      GROUP BY lt.id, lt.name, lt.color
      ORDER BY applications DESC
    `, queryParams);

    res.json({
      success: true,
      data: {
        monthly: leaveData,
        byType: leaveTypeData
      }
    });

  } catch (error) {
    console.error('Leave report error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Payroll Report
router.get('/payroll', authenticateToken, checkPermission('reports.read'), async (req, res) => {
  try {
    const { startDate, endDate, departmentId } = req.query;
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

    if (departmentId) {
      whereConditions.push('e.department_id = ?');
      queryParams.push(departmentId);
    }

    const whereClause = whereConditions.length > 0 ? 'WHERE ' + whereConditions.join(' AND ') : '';

    // Get monthly payroll data
    const [payrollData] = await pool.execute(`
      SELECT 
        DATE_FORMAT(pp.pay_date, '%Y-%m') as month,
        COUNT(pr.id) as total_records,
        SUM(pr.basic_salary) as total_basic_salary,
        SUM(pr.allowances) as total_allowances,
        SUM(pr.overtime_pay) as total_overtime_pay,
        SUM(pr.bonuses) as total_bonuses,
        SUM(pr.gross_salary) as total_gross_salary,
        SUM(pr.tax_deduction) as total_tax_deduction,
        SUM(pr.other_deductions) as total_other_deductions,
        SUM(pr.net_salary) as total_net_salary
      FROM payroll_records pr
      JOIN payroll_periods pp ON pr.payroll_period_id = pp.id
      JOIN employees e ON pr.employee_id = e.id
      ${whereClause}
      GROUP BY DATE_FORMAT(pp.pay_date, '%Y-%m')
      ORDER BY month
    `, queryParams);

    // Get department-wise data
    const [departmentData] = await pool.execute(`
      SELECT 
        d.name as department,
        COUNT(DISTINCT pr.employee_id) as employees,
        SUM(pr.gross_salary) as total_gross_salary,
        SUM(pr.net_salary) as total_net_salary,
        AVG(pr.net_salary) as avg_net_salary
      FROM payroll_records pr
      JOIN payroll_periods pp ON pr.payroll_period_id = pp.id
      JOIN employees e ON pr.employee_id = e.id
      LEFT JOIN departments d ON e.department_id = d.id
      ${whereClause}
      GROUP BY d.id, d.name
      ORDER BY total_net_salary DESC
    `, queryParams);

    res.json({
      success: true,
      data: {
        monthly: payrollData,
        byDepartment: departmentData
      }
    });

  } catch (error) {
    console.error('Payroll report error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Timesheet Report
router.get('/timesheet', authenticateToken, checkPermission('reports.read'), async (req, res) => {
  try {
    const { startDate, endDate, projectId } = req.query;
    const { companyId, role } = req.user;

    // Build query conditions
    let whereConditions = [];
    let queryParams = [];

    if (role !== 'super_admin') {
      whereConditions.push('e.company_id = ?');
      queryParams.push(companyId);
    }

    if (startDate) {
      whereConditions.push('t.date >= ?');
      queryParams.push(startDate);
    }

    if (endDate) {
      whereConditions.push('t.date <= ?');
      queryParams.push(endDate);
    }

    if (projectId) {
      whereConditions.push('t.project_id = ?');
      queryParams.push(projectId);
    }

    const whereClause = whereConditions.length > 0 ? 'WHERE ' + whereConditions.join(' AND ') : '';

    // Get weekly timesheet data
    const [timesheetData] = await pool.execute(`
      SELECT 
        DATE_FORMAT(t.date, '%Y-%u') as week,
        COUNT(DISTINCT t.employee_id) as employees,
        SUM(t.hours) as total_hours,
        AVG(t.hours) as avg_hours_per_employee
      FROM timesheets t
      JOIN employees e ON t.employee_id = e.id
      ${whereClause}
      GROUP BY DATE_FORMAT(t.date, '%Y-%u')
      ORDER BY week
    `, queryParams);

    // Get project-wise data
    const [projectData] = await pool.execute(`
      SELECT 
        p.name as project,
        COUNT(DISTINCT t.employee_id) as employees,
        SUM(t.hours) as total_hours,
        AVG(t.hours) as avg_hours
      FROM timesheets t
      JOIN projects p ON t.project_id = p.id
      JOIN employees e ON t.employee_id = e.id
      ${whereClause}
      GROUP BY p.id, p.name
      ORDER BY total_hours DESC
    `, queryParams);

    res.json({
      success: true,
      data: {
        weekly: timesheetData,
        byProject: projectData
      }
    });

  } catch (error) {
    console.error('Timesheet report error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Account Statement Report
router.get('/account-statement', authenticateToken, checkPermission('reports.read'), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const { companyId, role } = req.user;

    // This would typically involve financial transactions
    // For now, we'll return payroll data as income and some mock expense data
    
    const [incomeData] = await pool.execute(`
      SELECT 
        DATE_FORMAT(pp.pay_date, '%Y-%m') as month,
        SUM(pr.gross_salary) as income
      FROM payroll_records pr
      JOIN payroll_periods pp ON pr.payroll_period_id = pp.id
      JOIN employees e ON pr.employee_id = e.id
      WHERE e.company_id = ? OR ? = 'super_admin'
      GROUP BY DATE_FORMAT(pp.pay_date, '%Y-%m')
      ORDER BY month
    `, [companyId, role]);

    // Mock expense data (you'd have a proper expenses table)
    const expenseData = incomeData.map(item => ({
      month: item.month,
      expense: parseFloat(item.income) * 0.7 // 70% of income as expenses
    }));

    const accountData = incomeData.map(income => {
      const expense = expenseData.find(exp => exp.month === income.month);
      return {
        month: income.month,
        income: parseFloat(income.income) || 0,
        expense: expense?.expense || 0,
        balance: (parseFloat(income.income) || 0) - (expense?.expense || 0)
      };
    });

    res.json({
      success: true,
      data: accountData
    });

  } catch (error) {
    console.error('Account statement report error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
