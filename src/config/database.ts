// Database configuration for HRMS
export const DB_CONFIG = {
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: '',
  database: 'hrm_system',
  charset: 'utf8mb4',
  timezone: '+00:00',
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true,
};

// API endpoints configuration
export const API_ENDPOINTS = {
  BASE_URL: process.env.NODE_ENV === 'production' 
    ? 'https://api.hrmgo.com' 
    : 'http://localhost:8000/api',
  
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
  },
  
  USERS: {
    LIST: '/users',
    CREATE: '/users',
    UPDATE: '/users/:id',
    DELETE: '/users/:id',
    PROFILE: '/users/profile',
  },
  
  EMPLOYEES: {
    LIST: '/employees',
    CREATE: '/employees',
    UPDATE: '/employees/:id',
    DELETE: '/employees/:id',
    IMPORT: '/employees/import',
    EXPORT: '/employees/export',
  },
  
  ATTENDANCE: {
    LIST: '/attendance',
    CHECK_IN: '/attendance/check-in',
    CHECK_OUT: '/attendance/check-out',
    REPORT: '/attendance/report',
    BULK_IMPORT: '/attendance/bulk-import',
  },
  
  LEAVE: {
    LIST: '/leave',
    APPLY: '/leave/apply',
    APPROVE: '/leave/:id/approve',
    REJECT: '/leave/:id/reject',
    BALANCE: '/leave/balance',
  },
  
  PAYROLL: {
    LIST: '/payroll',
    PROCESS: '/payroll/process',
    PAYSLIP: '/payroll/payslip/:id',
    GENERATE: '/payroll/generate',
  },
  
  RECRUITMENT: {
    JOBS: '/recruitment/jobs',
    APPLICATIONS: '/recruitment/applications',
    INTERVIEWS: '/recruitment/interviews',
  },
  
  REPORTS: {
    DASHBOARD: '/reports/dashboard',
    EMPLOYEES: '/reports/employees',
    ATTENDANCE: '/reports/attendance',
    PAYROLL: '/reports/payroll',
  },
};

// File upload configuration
export const UPLOAD_CONFIG = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_TYPES: [
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ],
  UPLOAD_PATH: '/uploads/',
};

// Pagination configuration
export const PAGINATION_CONFIG = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 20, 50, 100],
  MAX_PAGE_SIZE: 100,
};

// Date and time configuration
export const DATE_CONFIG = {
  DEFAULT_DATE_FORMAT: 'YYYY-MM-DD',
  DEFAULT_TIME_FORMAT: 'HH:mm:ss',
  DEFAULT_DATETIME_FORMAT: 'YYYY-MM-DD HH:mm:ss',
  TIMEZONE: 'UTC',
};

// Notification configuration
export const NOTIFICATION_CONFIG = {
  TYPES: {
    SUCCESS: 'success',
    ERROR: 'error',
    WARNING: 'warning',
    INFO: 'info',
  },
  DURATION: 5000, // 5 seconds
  POSITION: 'top-right',
};

// Role-based permissions
export const PERMISSIONS = {
  // Employee permissions
  EMPLOYEES: {
    READ: 'employees.read',
    CREATE: 'employees.create',
    UPDATE: 'employees.update',
    DELETE: 'employees.delete',
    IMPORT: 'employees.import',
    EXPORT: 'employees.export',
  },
  
  // Attendance permissions
  ATTENDANCE: {
    READ: 'attendance.read',
    CREATE: 'attendance.create',
    UPDATE: 'attendance.update',
    DELETE: 'attendance.delete',
    REPORT: 'attendance.report',
  },
  
  // Leave permissions
  LEAVE: {
    READ: 'leave.read',
    CREATE: 'leave.create',
    UPDATE: 'leave.update',
    APPROVE: 'leave.approve',
    REJECT: 'leave.reject',
  },
  
  // Payroll permissions
  PAYROLL: {
    READ: 'payroll.read',
    CREATE: 'payroll.create',
    UPDATE: 'payroll.update',
    PROCESS: 'payroll.process',
    PAYSLIP: 'payroll.payslip',
  },
  
  // Recruitment permissions
  RECRUITMENT: {
    READ: 'recruitment.read',
    CREATE: 'recruitment.create',
    UPDATE: 'recruitment.update',
    DELETE: 'recruitment.delete',
  },
  
  // Reports permissions
  REPORTS: {
    READ: 'reports.read',
    EXPORT: 'reports.export',
  },
  
  // System permissions
  SYSTEM: {
    SETTINGS: 'system.settings',
    USERS: 'system.users',
    BACKUP: 'system.backup',
    LOGS: 'system.logs',
  },
};

// Default role permissions
export const ROLE_PERMISSIONS = {
  SUPER_ADMIN: ['*'], // All permissions
  COMPANY_ADMIN: [
    'employees.read', 'employees.create', 'employees.update', 'employees.delete',
    'attendance.read', 'attendance.create', 'attendance.update', 'attendance.report',
    'leave.read', 'leave.create', 'leave.update', 'leave.approve', 'leave.reject',
    'payroll.read', 'payroll.create', 'payroll.update', 'payroll.process',
    'recruitment.read', 'recruitment.create', 'recruitment.update',
    'reports.read', 'reports.export',
  ],
  EMPLOYEE: [
    'profile.read', 'profile.update',
    'attendance.read', 'attendance.create',
    'leave.read', 'leave.create',
    'payslip.read',
  ],
};
