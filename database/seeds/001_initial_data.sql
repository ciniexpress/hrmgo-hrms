-- HRMS Database Seeds: Initial Data
-- Version: 1.0.0
-- Created: 2024-01-01

USE hrm_system;

-- Insert sample companies
INSERT INTO companies (id, name, legal_name, tax_id, email, phone, address, city, state, country, zip_code) VALUES
(1, 'HRMGO Inc.', 'HRMGO Incorporated', 'TAX123456789', 'info@hrmgo.com', '+1-555-0123', '123 Business Avenue, Suite 100', 'New York', 'NY', 'USA', '10001'),
(2, 'TechCorp Solutions', 'TechCorp Solutions LLC', 'TAX987654321', 'contact@techcorp.com', '+1-555-0456', '456 Technology Drive', 'San Francisco', 'CA', 'USA', '94105');

-- Insert sample branches
INSERT INTO branches (id, company_id, name, location, address, city, state, country, zip_code) VALUES
(1, 1, 'New York Headquarters', 'NYC', '123 Business Avenue, Suite 100', 'New York', 'NY', 'USA', '10001'),
(2, 1, 'Chicago Office', 'Chicago', '789 Corporate Plaza', 'Chicago', 'IL', 'USA', '60601'),
(3, 2, 'San Francisco Office', 'SF', '456 Technology Drive', 'San Francisco', 'CA', 'USA', '94105');

-- Insert sample departments
INSERT INTO departments (id, company_id, branch_id, name, description) VALUES
(1, 1, 1, 'Human Resources', 'Human Resources and People Operations'),
(2, 1, 1, 'Information Technology', 'IT Services and Development'),
(3, 1, 1, 'Finance', 'Financial Management and Accounting'),
(4, 1, 1, 'Marketing', 'Marketing and Brand Management'),
(5, 1, 1, 'Operations', 'Business Operations and Management'),
(6, 1, 1, 'Sales', 'Sales and Business Development'),
(7, 2, 3, 'Engineering', 'Software Engineering and Development'),
(8, 2, 3, 'Product Management', 'Product Strategy and Management');

-- Insert sample designations
INSERT INTO designations (id, company_id, department_id, name, description) VALUES
(1, 1, 1, 'CEO', 'Chief Executive Officer'),
(2, 1, 2, 'CTO', 'Chief Technology Officer'),
(3, 1, 3, 'CFO', 'Chief Financial Officer'),
(4, 1, 4, 'CMO', 'Chief Marketing Officer'),
(5, 1, 5, 'COO', 'Chief Operating Officer'),
(6, 1, 6, 'VP Sales', 'Vice President of Sales'),
(7, 1, 1, 'HR Manager', 'Human Resources Manager'),
(8, 1, 1, 'HR Specialist', 'Human Resources Specialist'),
(9, 1, 2, 'Senior Developer', 'Senior Software Developer'),
(10, 1, 2, 'Developer', 'Software Developer'),
(11, 1, 3, 'Accountant', 'Senior Accountant'),
(12, 1, 3, 'Financial Analyst', 'Financial Analyst'),
(13, 1, 4, 'Marketing Specialist', 'Marketing Specialist'),
(14, 1, 4, 'Content Manager', 'Content Marketing Manager'),
(15, 1, 5, 'Operations Manager', 'Operations Manager'),
(16, 1, 6, 'Sales Executive', 'Sales Executive'),
(17, 2, 7, 'Lead Engineer', 'Lead Software Engineer'),
(18, 2, 8, 'Product Manager', 'Senior Product Manager');

-- Insert sample users
INSERT INTO users (id, name, email, password, role, status, profile_photo) VALUES
(1, 'Super Admin', 'admin@hrmgo.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'super_admin', 'active', 'https://img.heroui.chat/image/avatar?w=150&h=150&u=1'),
(2, 'John Smith', 'john.smith@hrmgo.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'company_admin', 'active', 'https://img.heroui.chat/image/avatar?w=150&h=150&u=2'),
(3, 'Sarah Johnson', 'sarah.johnson@hrmgo.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'employee', 'active', 'https://img.heroui.chat/image/avatar?w=150&h=150&u=3'),
(4, 'Mike Wilson', 'mike.wilson@hrmgo.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'employee', 'active', 'https://img.heroui.chat/image/avatar?w=150&h=150&u=4'),
(5, 'Emily Davis', 'emily.davis@hrmgo.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'employee', 'active', 'https://img.heroui.chat/image/avatar?w=150&h=150&u=5'),
(6, 'David Brown', 'david.brown@hrmgo.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'employee', 'active', 'https://img.heroui.chat/image/avatar?w=150&h=150&u=6'),
(7, 'Lisa Garcia', 'lisa.garcia@hrmgo.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'employee', 'active', 'https://img.heroui.chat/image/avatar?w=150&h=150&u=7'),
(8, 'Robert Martinez', 'robert.martinez@hrmgo.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'employee', 'active', 'https://img.heroui.chat/image/avatar?w=150&h=150&u=8'),
(9, 'Jennifer Anderson', 'jennifer.anderson@hrmgo.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'employee', 'active', 'https://img.heroui.chat/image/avatar?w=150&h=150&u=9'),
(10, 'William Taylor', 'william.taylor@hrmgo.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'employee', 'active', 'https://img.heroui.chat/image/avatar?w=150&h=150&u=10');

-- Insert sample employees
INSERT INTO employees (id, user_id, company_id, branch_id, department_id, designation_id, employee_id, first_name, last_name, email, phone, date_of_birth, gender, joining_date, status) VALUES
(1, 2, 1, 1, 1, 1, 'EMP001', 'John', 'Smith', 'john.smith@hrmgo.com', '+1-555-0001', '1980-05-15', 'male', '2020-01-15', 'active'),
(2, 3, 1, 1, 1, 7, 'EMP002', 'Sarah', 'Johnson', 'sarah.johnson@hrmgo.com', '+1-555-0002', '1985-08-22', 'female', '2020-03-10', 'active'),
(3, 4, 1, 1, 2, 9, 'EMP003', 'Mike', 'Wilson', 'mike.wilson@hrmgo.com', '+1-555-0003', '1988-12-03', 'male', '2020-06-01', 'active'),
(4, 5, 1, 1, 3, 11, 'EMP004', 'Emily', 'Davis', 'emily.davis@hrmgo.com', '+1-555-0004', '1990-04-18', 'female', '2020-08-15', 'active'),
(5, 6, 1, 1, 4, 13, 'EMP005', 'David', 'Brown', 'david.brown@hrmgo.com', '+1-555-0005', '1987-11-25', 'male', '2021-01-20', 'active'),
(6, 7, 1, 1, 5, 15, 'EMP006', 'Lisa', 'Garcia', 'lisa.garcia@hrmgo.com', '+1-555-0006', '1983-07-12', 'female', '2021-03-05', 'active'),
(7, 8, 1, 1, 6, 16, 'EMP007', 'Robert', 'Martinez', 'robert.martinez@hrmgo.com', '+1-555-0007', '1986-09-30', 'male', '2021-05-10', 'active'),
(8, 9, 1, 1, 2, 10, 'EMP008', 'Jennifer', 'Anderson', 'jennifer.anderson@hrmgo.com', '+1-555-0008', '1992-02-14', 'female', '2021-07-25', 'active'),
(9, 10, 1, 1, 3, 12, 'EMP009', 'William', 'Taylor', 'william.taylor@hrmgo.com', '+1-555-0009', '1984-10-08', 'male', '2021-09-12', 'active');

-- Insert sample leave types
INSERT INTO leave_types (id, company_id, name, days_allowed, requires_approval, is_paid) VALUES
(1, 1, 'Annual Leave', 20, TRUE, TRUE),
(2, 1, 'Sick Leave', 10, TRUE, TRUE),
(3, 1, 'Personal Leave', 5, TRUE, FALSE),
(4, 1, 'Maternity Leave', 90, TRUE, TRUE),
(5, 1, 'Paternity Leave', 14, TRUE, TRUE),
(6, 1, 'Emergency Leave', 3, FALSE, FALSE),
(7, 1, 'Study Leave', 10, TRUE, FALSE);

-- Insert sample salary components
INSERT INTO salary_components (id, company_id, name, type, is_taxable, is_fixed) VALUES
(1, 1, 'Basic Salary', 'earning', TRUE, TRUE),
(2, 1, 'House Rent Allowance', 'earning', TRUE, TRUE),
(3, 1, 'Transport Allowance', 'earning', TRUE, TRUE),
(4, 1, 'Medical Allowance', 'earning', TRUE, TRUE),
(5, 1, 'Performance Bonus', 'earning', TRUE, FALSE),
(6, 1, 'Overtime Pay', 'earning', TRUE, FALSE),
(7, 1, 'Income Tax', 'deduction', FALSE, FALSE),
(8, 1, 'Provident Fund', 'deduction', FALSE, TRUE),
(9, 1, 'Professional Tax', 'deduction', FALSE, TRUE),
(10, 1, 'Health Insurance', 'deduction', FALSE, TRUE);

-- Insert sample employee salaries
INSERT INTO employee_salaries (id, employee_id, basic_salary, effective_date, payment_type, bank_name, account_number, account_name) VALUES
(1, 1, 15000.00, '2020-01-15', 'monthly', 'Chase Bank', '1234567890', 'John Smith'),
(2, 2, 12000.00, '2020-03-10', 'monthly', 'Bank of America', '2345678901', 'Sarah Johnson'),
(3, 3, 13000.00, '2020-06-01', 'monthly', 'Wells Fargo', '3456789012', 'Mike Wilson'),
(4, 4, 11000.00, '2020-08-15', 'monthly', 'Citibank', '4567890123', 'Emily Davis'),
(5, 5, 10000.00, '2021-01-20', 'monthly', 'Chase Bank', '5678901234', 'David Brown'),
(6, 6, 12500.00, '2021-03-05', 'monthly', 'Bank of America', '6789012345', 'Lisa Garcia'),
(7, 7, 9500.00, '2021-05-10', 'monthly', 'Wells Fargo', '7890123456', 'Robert Martinez'),
(8, 8, 10500.00, '2021-07-25', 'monthly', 'Citibank', '8901234567', 'Jennifer Anderson'),
(9, 9, 11500.00, '2021-09-12', 'monthly', 'Chase Bank', '9012345678', 'William Taylor');

-- Insert sample employee salary components
INSERT INTO employee_salary_components (id, employee_salary_id, salary_component_id, amount, percentage) VALUES
-- John Smith (CEO)
(1, 1, 2, 6000.00, 40.00), -- HRA
(2, 1, 3, 2000.00, NULL), -- Transport
(3, 1, 4, 1500.00, NULL), -- Medical
(4, 1, 7, 3000.00, NULL), -- Income Tax
(5, 1, 8, 1500.00, 10.00), -- PF
(6, 1, 9, 200.00, NULL), -- Professional Tax
(7, 1, 10, 500.00, NULL), -- Health Insurance

-- Sarah Johnson (HR Manager)
(8, 2, 2, 4800.00, 40.00), -- HRA
(9, 2, 3, 1500.00, NULL), -- Transport
(10, 2, 4, 1200.00, NULL), -- Medical
(11, 2, 7, 2400.00, NULL), -- Income Tax
(12, 2, 8, 1200.00, 10.00), -- PF
(13, 2, 9, 200.00, NULL), -- Professional Tax
(14, 2, 10, 400.00, NULL), -- Health Insurance

-- Mike Wilson (Senior Developer)
(15, 3, 2, 5200.00, 40.00), -- HRA
(16, 3, 3, 1800.00, NULL), -- Transport
(17, 3, 4, 1300.00, NULL), -- Medical
(18, 3, 7, 2600.00, NULL), -- Income Tax
(19, 3, 8, 1300.00, 10.00), -- PF
(20, 3, 9, 200.00, NULL), -- Professional Tax
(21, 3, 10, 450.00, NULL); -- Health Insurance

-- Insert sample attendance records (last 30 days)
INSERT INTO attendance (employee_id, date, check_in, check_out, status, work_hours, ip_address, location_latitude, location_longitude) VALUES
-- John Smith
(1, CURDATE() - INTERVAL 1 DAY, CONCAT(CURDATE() - INTERVAL 1 DAY, ' 09:00:00'), CONCAT(CURDATE() - INTERVAL 1 DAY, ' 18:00:00'), 'present', 9.00, '192.168.1.100', 40.7128, -74.0060),
(1, CURDATE() - INTERVAL 2 DAY, CONCAT(CURDATE() - INTERVAL 2 DAY, ' 09:15:00'), CONCAT(CURDATE() - INTERVAL 2 DAY, ' 18:15:00'), 'present', 9.00, '192.168.1.100', 40.7128, -74.0060),
(1, CURDATE() - INTERVAL 3 DAY, CONCAT(CURDATE() - INTERVAL 3 DAY, ' 08:45:00'), CONCAT(CURDATE() - INTERVAL 3 DAY, ' 17:45:00'), 'present', 9.00, '192.168.1.100', 40.7128, -74.0060),

-- Sarah Johnson
(2, CURDATE() - INTERVAL 1 DAY, CONCAT(CURDATE() - INTERVAL 1 DAY, ' 09:00:00'), CONCAT(CURDATE() - INTERVAL 1 DAY, ' 18:00:00'), 'present', 9.00, '192.168.1.101', 40.7128, -74.0060),
(2, CURDATE() - INTERVAL 2 DAY, CONCAT(CURDATE() - INTERVAL 2 DAY, ' 09:30:00'), CONCAT(CURDATE() - INTERVAL 2 DAY, ' 18:30:00'), 'late', 9.00, '192.168.1.101', 40.7128, -74.0060),
(2, CURDATE() - INTERVAL 3 DAY, NULL, NULL, 'absent', 0.00, NULL, NULL, NULL),

-- Mike Wilson
(3, CURDATE() - INTERVAL 1 DAY, CONCAT(CURDATE() - INTERVAL 1 DAY, ' 09:00:00'), CONCAT(CURDATE() - INTERVAL 1 DAY, ' 18:00:00'), 'present', 9.00, '192.168.1.102', 40.7128, -74.0060),
(3, CURDATE() - INTERVAL 2 DAY, CONCAT(CURDATE() - INTERVAL 2 DAY, ' 09:00:00'), CONCAT(CURDATE() - INTERVAL 2 DAY, ' 18:00:00'), 'present', 9.00, '192.168.1.102', 40.7128, -74.0060),
(3, CURDATE() - INTERVAL 3 DAY, CONCAT(CURDATE() - INTERVAL 3 DAY, ' 09:00:00'), CONCAT(CURDATE() - INTERVAL 3 DAY, ' 18:00:00'), 'present', 9.00, '192.168.1.102', 40.7128, -74.0060);

-- Insert sample leave applications
INSERT INTO leave_applications (employee_id, leave_type_id, start_date, end_date, total_days, reason, status, approved_by, approved_at) VALUES
(2, 1, CURDATE() + INTERVAL 7 DAY, CURDATE() + INTERVAL 10 DAY, 4, 'Family vacation', 'approved', 1, NOW()),
(3, 2, CURDATE() + INTERVAL 3 DAY, CURDATE() + INTERVAL 3 DAY, 1, 'Doctor appointment', 'pending', NULL, NULL),
(4, 1, CURDATE() + INTERVAL 14 DAY, CURDATE() + INTERVAL 21 DAY, 8, 'Holiday trip', 'pending', NULL, NULL),
(5, 6, CURDATE() + INTERVAL 1 DAY, CURDATE() + INTERVAL 1 DAY, 1, 'Emergency', 'approved', 1, NOW());

-- Insert sample job postings
INSERT INTO job_postings (id, company_id, department_id, designation_id, title, description, requirements, responsibilities, location, job_type, experience_min, experience_max, salary_min, salary_max, vacancies, closing_date, status) VALUES
(1, 1, 2, 9, 'Senior React Developer', 'We are looking for an experienced React developer to join our development team.', '3+ years React experience, JavaScript, TypeScript, Redux', 'Develop and maintain React applications, Code reviews, Team collaboration', 'New York, NY', 'full_time', 3, 5, 80000, 120000, 2, CURDATE() + INTERVAL 30 DAY, 'published'),
(2, 1, 1, 8, 'HR Specialist', 'Join our HR team to help manage employee relations and recruitment.', '2+ years HR experience, Communication skills, HRIS knowledge', 'Recruitment, Employee relations, HR administration', 'New York, NY', 'full_time', 2, 4, 60000, 80000, 1, CURDATE() + INTERVAL 45 DAY, 'published'),
(3, 1, 4, 13, 'Marketing Specialist', 'Help us grow our brand and reach new customers.', '2+ years marketing experience, Digital marketing, Analytics', 'Campaign management, Content creation, Analytics', 'New York, NY', 'full_time', 2, 4, 55000, 75000, 1, CURDATE() + INTERVAL 20 DAY, 'published');

-- Insert sample job applications
INSERT INTO job_applications (job_posting_id, first_name, last_name, email, phone, resume, cover_letter, status, source) VALUES
(1, 'Alex', 'Thompson', 'alex.thompson@email.com', '+1-555-1001', '/resumes/alex_thompson.pdf', 'I am excited to apply for the Senior React Developer position...', 'screening', 'LinkedIn'),
(1, 'Maria', 'Rodriguez', 'maria.rodriguez@email.com', '+1-555-1002', '/resumes/maria_rodriguez.pdf', 'With 4 years of React experience, I believe I am a perfect fit...', 'interview', 'Company Website'),
(2, 'James', 'Wilson', 'james.wilson@email.com', '+1-555-1003', '/resumes/james_wilson.pdf', 'I have extensive experience in HR and employee relations...', 'new', 'Indeed'),
(3, 'Sophia', 'Lee', 'sophia.lee@email.com', '+1-555-1004', '/resumes/sophia_lee.pdf', 'I am passionate about digital marketing and brand growth...', 'testing', 'Glassdoor');

-- Insert sample performance cycles
INSERT INTO performance_cycles (id, company_id, name, start_date, end_date, status) VALUES
(1, 1, 'Q1 2024 Performance Review', '2024-01-01', '2024-03-31', 'completed'),
(2, 1, 'Q2 2024 Performance Review', '2024-04-01', '2024-06-30', 'active'),
(3, 1, 'Q3 2024 Performance Review', '2024-07-01', '2024-09-30', 'draft');

-- Insert sample performance reviews
INSERT INTO performance_reviews (cycle_id, employee_id, reviewer_id, overall_rating, comments, status, submission_date) VALUES
(1, 1, 2, 4.5, 'Excellent leadership and strategic thinking. Consistently exceeds expectations.', 'completed', '2024-03-25'),
(1, 2, 1, 4.2, 'Great HR management skills. Strong team player.', 'completed', '2024-03-28'),
(1, 3, 1, 4.0, 'Solid technical skills. Good team collaboration.', 'completed', '2024-03-30'),
(2, 1, 2, NULL, NULL, 'pending', NULL),
(2, 2, 1, NULL, NULL, 'pending', NULL);

-- Insert sample training programs
INSERT INTO training_programs (id, company_id, title, description, start_date, end_date, location, cost, status) VALUES
(1, 1, 'Leadership Development Program', 'Comprehensive leadership training for managers and senior employees', '2024-02-01', '2024-02-28', 'Conference Room A', 5000.00, 'completed'),
(2, 1, 'React Advanced Training', 'Advanced React concepts and best practices', '2024-03-15', '2024-03-20', 'Training Center', 2000.00, 'completed'),
(3, 1, 'HR Compliance Workshop', 'Latest HR laws and compliance requirements', '2024-04-10', '2024-04-12', 'Online', 1500.00, 'planned');

-- Insert sample training participants
INSERT INTO training_participants (program_id, employee_id, status, completion_date, feedback) VALUES
(1, 1, 'completed', '2024-02-28', 'Excellent program, learned a lot about leadership strategies.'),
(1, 2, 'completed', '2024-02-28', 'Very informative and practical training.'),
(2, 3, 'completed', '2024-03-20', 'Great technical training, improved my React skills significantly.'),
(2, 8, 'completed', '2024-03-20', 'Very helpful for understanding advanced React patterns.'),
(3, 2, 'enrolled', NULL, NULL),
(3, 8, 'enrolled', NULL, NULL);

-- Insert sample assets
INSERT INTO assets (id, company_id, name, asset_code, category, purchase_date, purchase_cost, warranty_expiry, status, notes) VALUES
(1, 1, 'MacBook Pro 16"', 'LAP001', 'Laptop', '2023-01-15', 2500.00, '2026-01-15', 'assigned', 'High-performance laptop for development'),
(2, 1, 'Dell Monitor 27"', 'MON001', 'Monitor', '2023-02-01', 400.00, '2026-02-01', 'assigned', '4K monitor for design work'),
(3, 1, 'Office Desk', 'DESK001', 'Furniture', '2023-01-01', 300.00, NULL, 'assigned', 'Ergonomic office desk'),
(4, 1, 'Office Chair', 'CHAIR001', 'Furniture', '2023-01-01', 200.00, NULL, 'assigned', 'Ergonomic office chair'),
(5, 1, 'iPhone 14 Pro', 'PHONE001', 'Mobile Device', '2023-03-01', 1000.00, '2026-03-01', 'available', 'Company mobile phone');

-- Insert sample asset assignments
INSERT INTO asset_assignments (asset_id, employee_id, assigned_date, condition_on_assign, notes) VALUES
(1, 3, '2023-01-20', 'Excellent condition', 'Assigned for development work'),
(2, 3, '2023-02-05', 'New', 'Primary monitor for development setup'),
(3, 1, '2023-01-15', 'New', 'Executive office desk'),
(4, 1, '2023-01-15', 'New', 'Executive office chair');

-- Insert sample announcements
INSERT INTO announcements (id, company_id, title, description, start_date, end_date, departments, created_by) VALUES
(1, 1, 'Company Picnic 2024', 'Join us for our annual company picnic on June 15th at Central Park. Food and activities will be provided.', '2024-06-01', '2024-06-15', 'All', 1),
(2, 1, 'New Health Insurance Benefits', 'We have updated our health insurance benefits. Please review the new coverage details in your employee portal.', '2024-01-01', '2024-12-31', 'All', 1),
(3, 1, 'IT Maintenance Window', 'Scheduled maintenance on Sunday, March 10th from 2 AM to 6 AM. Some systems may be unavailable.', '2024-03-08', '2024-03-10', 'IT', 1);

-- Insert sample documents
INSERT INTO documents (id, company_id, title, description, file_path, category, visibility, uploaded_by) VALUES
(1, 1, 'Employee Handbook 2024', 'Complete employee handbook with policies and procedures', '/documents/employee_handbook_2024.pdf', 'Policy', 'public', 1),
(2, 1, 'Health Insurance Policy', 'Detailed health insurance coverage and benefits', '/documents/health_insurance_policy.pdf', 'Benefits', 'public', 1),
(3, 1, 'Confidential Salary Structure', 'Internal salary structure and pay grades', '/documents/salary_structure.pdf', 'HR', 'restricted', 1),
(4, 1, 'IT Security Guidelines', 'Information technology security policies and procedures', '/documents/it_security_guidelines.pdf', 'IT', 'private', 1);

-- Insert sample system settings
INSERT INTO system_settings (id, company_id, setting_key, setting_value) VALUES
(1, 1, 'company_name', 'HRMGO Inc.'),
(2, 1, 'company_logo', '/uploads/logo.png'),
(3, 1, 'default_timezone', 'America/New_York'),
(4, 1, 'working_hours_start', '09:00'),
(5, 1, 'working_hours_end', '18:00'),
(6, 1, 'lunch_break_duration', '60'),
(7, 1, 'attendance_tolerance_minutes', '15'),
(8, 1, 'max_leave_days_per_year', '20'),
(9, 1, 'email_notifications_enabled', 'true'),
(10, 1, 'sms_notifications_enabled', 'false'),
(11, 1, 'biometric_attendance_enabled', 'true'),
(12, 1, 'gps_attendance_enabled', 'true'),
(13, 1, 'auto_approve_leave_days', '1'),
(14, 1, 'payroll_processing_day', '25'),
(15, 1, 'performance_review_frequency', 'quarterly');

-- Insert sample audit logs
INSERT INTO audit_logs (user_id, action, entity_type, entity_id, old_values, new_values, ip_address, user_agent) VALUES
(1, 'CREATE', 'employees', 1, NULL, '{"employee_id":"EMP001","name":"John Smith"}', '192.168.1.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),
(1, 'UPDATE', 'employees', 2, '{"status":"inactive"}', '{"status":"active"}', '192.168.1.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),
(2, 'CREATE', 'leave_applications', 1, NULL, '{"employee_id":2,"leave_type":"Annual Leave","days":4}', '192.168.1.2', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'),
(1, 'APPROVE', 'leave_applications', 1, '{"status":"pending"}', '{"status":"approved"}', '192.168.1.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');

-- Update auto increment values to avoid conflicts
ALTER TABLE companies AUTO_INCREMENT = 3;
ALTER TABLE branches AUTO_INCREMENT = 4;
ALTER TABLE departments AUTO_INCREMENT = 9;
ALTER TABLE designations AUTO_INCREMENT = 19;
ALTER TABLE users AUTO_INCREMENT = 11;
ALTER TABLE employees AUTO_INCREMENT = 10;
ALTER TABLE leave_types AUTO_INCREMENT = 8;
ALTER TABLE salary_components AUTO_INCREMENT = 11;
ALTER TABLE employee_salaries AUTO_INCREMENT = 10;
ALTER TABLE employee_salary_components AUTO_INCREMENT = 22;
ALTER TABLE job_postings AUTO_INCREMENT = 4;
ALTER TABLE job_applications AUTO_INCREMENT = 5;
ALTER TABLE performance_cycles AUTO_INCREMENT = 4;
ALTER TABLE performance_reviews AUTO_INCREMENT = 6;
ALTER TABLE training_programs AUTO_INCREMENT = 4;
ALTER TABLE training_participants AUTO_INCREMENT = 6;
ALTER TABLE assets AUTO_INCREMENT = 6;
ALTER TABLE asset_assignments AUTO_INCREMENT = 5;
ALTER TABLE announcements AUTO_INCREMENT = 4;
ALTER TABLE documents AUTO_INCREMENT = 5;
ALTER TABLE system_settings AUTO_INCREMENT = 16;
ALTER TABLE audit_logs AUTO_INCREMENT = 5;
