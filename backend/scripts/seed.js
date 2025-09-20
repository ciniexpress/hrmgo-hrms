const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Create permissions
    const permissions = [
      { name: 'employees.read', description: 'View employees', module: 'employees' },
      { name: 'employees.create', description: 'Create employees', module: 'employees' },
      { name: 'employees.update', description: 'Update employees', module: 'employees' },
      { name: 'employees.delete', description: 'Delete employees', module: 'employees' },
      { name: 'attendance.read', description: 'View attendance', module: 'attendance' },
      { name: 'attendance.update', description: 'Update attendance', module: 'attendance' },
      { name: 'leave.read', description: 'View leave applications', module: 'leave' },
      { name: 'leave.create', description: 'Apply for leave', module: 'leave' },
      { name: 'leave.approve', description: 'Approve leave applications', module: 'leave' },
      { name: 'payroll.read', description: 'View payroll', module: 'payroll' },
      { name: 'payroll.create', description: 'Create payroll', module: 'payroll' },
      { name: 'payroll.approve', description: 'Approve payroll', module: 'payroll' },
      { name: 'reports.read', description: 'View reports', module: 'reports' },
      { name: 'reports.export', description: 'Export reports', module: 'reports' }
    ];

    for (const permission of permissions) {
      await pool.execute(
        'INSERT IGNORE INTO permissions (name, description, module) VALUES (?, ?, ?)',
        [permission.name, permission.description, permission.module]
      );
    }

    // Create role permissions
    const rolePermissions = [
      // Super Admin - all permissions
      ...permissions.map(p => ({ role: 'super_admin', permission: p.name })),
      // Company Admin - most permissions except super admin specific
      ...permissions.filter(p => !p.name.includes('super_admin')).map(p => ({ role: 'company_admin', permission: p.name })),
      // Employee - limited permissions
      { role: 'employee', permission: 'employees.read' },
      { role: 'employee', permission: 'attendance.read' },
      { role: 'employee', permission: 'leave.read' },
      { role: 'employee', permission: 'leave.create' },
      { role: 'employee', permission: 'payroll.read' },
      { role: 'employee', permission: 'reports.read' }
    ];

    for (const rp of rolePermissions) {
      const [permission] = await pool.execute('SELECT id FROM permissions WHERE name = ?', [rp.permission]);
      if (permission.length > 0) {
        await pool.execute(
          'INSERT IGNORE INTO role_permissions (role, permission_id) VALUES (?, ?)',
          [rp.role, permission[0].id]
        );
      }
    }

    // Create sample company
    const [companyResult] = await pool.execute(
      'INSERT IGNORE INTO companies (id, name, domain, email, address, phone) VALUES (?, ?, ?, ?, ?, ?)',
      [1, 'HRMGO Solutions', 'hrmgo.com', 'admin@hrmgo.com', '123 Business St, City, State 12345', '+1-555-0123']
    );

    // Create sample branches
    await pool.execute(
      'INSERT IGNORE INTO branches (id, company_id, name, address, phone, email) VALUES (?, ?, ?, ?, ?, ?)',
      [1, 1, 'Head Office', '123 Business St, City, State 12345', '+1-555-0123', 'headoffice@hrmgo.com']
    );

    // Create sample departments
    const departments = [
      { name: 'Human Resources', description: 'HR Management' },
      { name: 'Information Technology', description: 'IT Department' },
      { name: 'Finance', description: 'Finance & Accounting' },
      { name: 'Marketing', description: 'Marketing & Sales' },
      { name: 'Operations', description: 'Operations Management' }
    ];

    for (let i = 0; i < departments.length; i++) {
      await pool.execute(
        'INSERT IGNORE INTO departments (id, company_id, name, description) VALUES (?, ?, ?, ?)',
        [i + 1, 1, departments[i].name, departments[i].description]
      );
    }

    // Create sample designations
    const designations = [
      { name: 'CEO', level: 10 },
      { name: 'CTO', level: 9 },
      { name: 'HR Manager', level: 8 },
      { name: 'Senior Developer', level: 7 },
      { name: 'Developer', level: 6 },
      { name: 'Finance Manager', level: 8 },
      { name: 'Accountant', level: 5 },
      { name: 'Marketing Manager', level: 8 },
      { name: 'Sales Executive', level: 6 },
      { name: 'Operations Manager', level: 8 }
    ];

    for (let i = 0; i < designations.length; i++) {
      await pool.execute(
        'INSERT IGNORE INTO designations (id, company_id, name, level) VALUES (?, ?, ?, ?)',
        [i + 1, 1, designations[i].name, designations[i].level]
      );
    }

    // Create sample users and employees
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    const users = [
      { email: 'admin@hrmgo.com', role: 'super_admin', firstName: 'Super', lastName: 'Admin' },
      { email: 'ceo@hrmgo.com', role: 'company_admin', firstName: 'John', lastName: 'Smith' },
      { email: 'hr@hrmgo.com', role: 'employee', firstName: 'Jane', lastName: 'Doe' },
      { email: 'dev@hrmgo.com', role: 'employee', firstName: 'Mike', lastName: 'Johnson' },
      { email: 'finance@hrmgo.com', role: 'employee', firstName: 'Sarah', lastName: 'Wilson' }
    ];

    for (let i = 0; i < users.length; i++) {
      const user = users[i];
      
      // Create user
      const [userResult] = await pool.execute(
        'INSERT IGNORE INTO users (id, email, password, role, is_active, email_verified) VALUES (?, ?, ?, ?, ?, ?)',
        [i + 1, user.email, hashedPassword, user.role, true, true]
      );

      // Create employee
      const employeeId = `HRM${String(i + 1).padStart(4, '0')}`;
      await pool.execute(
        `INSERT IGNORE INTO employees (
          user_id, company_id, branch_id, department_id, designation_id, employee_id,
          first_name, last_name, phone, joining_date, employment_type, employment_status,
          salary, is_active
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          i + 1, 1, 1, 
          i === 0 ? 1 : i, // department_id
          i === 0 ? 1 : i + 1, // designation_id
          employeeId,
          user.firstName, user.lastName,
          `+1-555-${String(1000 + i).padStart(4, '0')}`,
          '2024-01-01',
          'full_time', 'active',
          50000 + (i * 10000), // salary
          true
        ]
      );
    }

    // Create leave types
    const leaveTypes = [
      { name: 'Annual Leave', maxDays: 21, color: '#0070F3' },
      { name: 'Sick Leave', maxDays: 10, color: '#F31260' },
      { name: 'Personal Leave', maxDays: 5, color: '#F5A524' },
      { name: 'Maternity Leave', maxDays: 90, color: '#17C964' },
      { name: 'Paternity Leave', maxDays: 14, color: '#8B5CF6' },
      { name: 'Emergency Leave', maxDays: 3, color: '#FF6B6B' }
    ];

    for (let i = 0; i < leaveTypes.length; i++) {
      await pool.execute(
        'INSERT IGNORE INTO leave_types (id, company_id, name, max_days_per_year, color) VALUES (?, ?, ?, ?, ?)',
        [i + 1, 1, leaveTypes[i].name, leaveTypes[i].maxDays, leaveTypes[i].color]
      );
    }

    // Create leave balances for employees
    for (let employeeId = 1; employeeId <= 5; employeeId++) {
      for (let leaveTypeId = 1; leaveTypeId <= 6; leaveTypeId++) {
        const maxDays = leaveTypes[leaveTypeId - 1].maxDays;
        await pool.execute(
          'INSERT IGNORE INTO leave_balances (employee_id, leave_type_id, year, total_days, remaining_days) VALUES (?, ?, ?, ?, ?)',
          [employeeId, leaveTypeId, 2024, maxDays, maxDays]
        );
      }
    }

    // Create salary structures
    await pool.execute(
      'INSERT IGNORE INTO salary_structures (id, company_id, name, description) VALUES (?, ?, ?, ?)',
      [1, 1, 'Standard Salary Structure', 'Default salary structure for all employees']
    );

    // Create salary components
    const components = [
      { name: 'Basic Salary', type: 'earning', value: 100, isTaxable: true },
      { name: 'House Rent Allowance', type: 'earning', value: 20, isTaxable: true },
      { name: 'Transport Allowance', type: 'earning', value: 10, isTaxable: true },
      { name: 'Income Tax', type: 'deduction', value: 10, isTaxable: false },
      { name: 'Provident Fund', type: 'deduction', value: 12, isTaxable: false }
    ];

    for (let i = 0; i < components.length; i++) {
      await pool.execute(
        'INSERT IGNORE INTO salary_components (salary_structure_id, name, type, value, is_taxable) VALUES (?, ?, ?, ?, ?)',
        [1, components[i].name, components[i].type, components[i].value, components[i].isTaxable]
      );
    }

    // Create employee salaries
    for (let i = 1; i <= 5; i++) {
      await pool.execute(
        'INSERT IGNORE INTO employee_salaries (employee_id, salary_structure_id, basic_salary, effective_date) VALUES (?, ?, ?, ?)',
        [i, 1, 50000 + (i * 10000), '2024-01-01']
      );
    }

    console.log('✅ Database seeded successfully!');
    console.log('📧 Test accounts created:');
    console.log('   - Super Admin: admin@hrmgo.com / password123');
    console.log('   - CEO: ceo@hrmgo.com / password123');
    console.log('   - HR: hr@hrmgo.com / password123');
    console.log('   - Developer: dev@hrmgo.com / password123');
    console.log('   - Finance: finance@hrmgo.com / password123');

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
};

seedDatabase();
