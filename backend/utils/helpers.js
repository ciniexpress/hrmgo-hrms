const { pool } = require('../config/database');

// Generate unique employee ID
const generateEmployeeId = async (companyId) => {
  try {
    // Get company prefix (first 3 letters of company name)
    const [companies] = await pool.execute(
      'SELECT name FROM companies WHERE id = ?',
      [companyId]
    );
    
    if (companies.length === 0) {
      throw new Error('Company not found');
    }
    
    const companyPrefix = companies[0].name.substring(0, 3).toUpperCase();
    
    // Get the last employee ID for this company
    const [employees] = await pool.execute(
      'SELECT employee_id FROM employees WHERE company_id = ? ORDER BY id DESC LIMIT 1',
      [companyId]
    );
    
    let nextNumber = 1;
    if (employees.length > 0) {
      const lastEmployeeId = employees[0].employee_id;
      const lastNumber = parseInt(lastEmployeeId.replace(companyPrefix, ''));
      nextNumber = lastNumber + 1;
    }
    
    return `${companyPrefix}${nextNumber.toString().padStart(4, '0')}`;
    
  } catch (error) {
    console.error('Error generating employee ID:', error);
    throw error;
  }
};

// Generate unique payslip number
const generatePayslipNumber = async (companyId, payrollPeriodId) => {
  try {
    const year = new Date().getFullYear();
    const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
    
    // Get company prefix
    const [companies] = await pool.execute(
      'SELECT name FROM companies WHERE id = ?',
      [companyId]
    );
    
    if (companies.length === 0) {
      throw new Error('Company not found');
    }
    
    const companyPrefix = companies[0].name.substring(0, 3).toUpperCase();
    
    // Get the last payslip number for this period
    const [payslips] = await pool.execute(
      'SELECT payslip_number FROM payslips p JOIN payroll_records pr ON p.payroll_record_id = pr.id WHERE pr.payroll_period_id = ? ORDER BY p.id DESC LIMIT 1',
      [payrollPeriodId]
    );
    
    let nextNumber = 1;
    if (payslips.length > 0) {
      const lastPayslipNumber = payslips[0].payslip_number;
      const lastNumber = parseInt(lastPayslipNumber.split('-').pop());
      nextNumber = lastNumber + 1;
    }
    
    return `${companyPrefix}-${year}${month}-${nextNumber.toString().padStart(4, '0')}`;
    
  } catch (error) {
    console.error('Error generating payslip number:', error);
    throw error;
  }
};

// Calculate working days between two dates
const calculateWorkingDays = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  let count = 0;
  
  while (start <= end) {
    const dayOfWeek = start.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Not Sunday (0) or Saturday (6)
      count++;
    }
    start.setDate(start.getDate() + 1);
  }
  
  return count;
};

// Calculate overtime hours
const calculateOvertimeHours = (totalHours, regularHours = 8) => {
  return Math.max(0, totalHours - regularHours);
};

// Format currency
const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount);
};

// Generate random string
const generateRandomString = (length = 10) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Validate email format
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate phone number
const isValidPhone = (phone) => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

// Calculate age from date of birth
const calculateAge = (dateOfBirth) => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

// Get pagination info
const getPaginationInfo = (page, limit, total) => {
  const totalPages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;
  
  return {
    page: parseInt(page),
    limit: parseInt(limit),
    total,
    totalPages,
    offset,
    hasNext: page < totalPages,
    hasPrev: page > 1
  };
};

// Sanitize input
const sanitizeInput = (input) => {
  if (typeof input === 'string') {
    return input.trim().replace(/[<>]/g, '');
  }
  return input;
};

// Generate file path
const generateFilePath = (originalName, folder = 'uploads') => {
  const timestamp = Date.now();
  const randomString = generateRandomString(8);
  const extension = originalName.split('.').pop();
  const fileName = `${timestamp}_${randomString}.${extension}`;
  return `${folder}/${fileName}`;
};

module.exports = {
  generateEmployeeId,
  generatePayslipNumber,
  calculateWorkingDays,
  calculateOvertimeHours,
  formatCurrency,
  generateRandomString,
  isValidEmail,
  isValidPhone,
  calculateAge,
  getPaginationInfo,
  sanitizeInput,
  generateFilePath
};
